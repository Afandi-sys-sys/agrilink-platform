import { Module, Injectable, OnModuleInit, OnModuleDestroy, Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Req, UnauthorizedException, ForbiddenException, NotFoundException, BadRequestException, SetMetadata } from "@nestjs/common";
import { JwtModule, JwtService } from "@nestjs/jwt";
import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";
import { IsEmail, IsString, MinLength, IsOptional, IsNumber, Min, IsIn } from "class-validator";
import { canManageListing, isValidEnquiryStatus } from "./domain";
@Injectable()
class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() { await this.$connect(); }
  async onModuleDestroy() { await this.$disconnect(); }
}
@Injectable()
class AuthService {
  constructor(private db: PrismaService, private jwt: JwtService) {}
  async register(data: RegisterDto) {
    const email = data.email.toLowerCase().trim();
    if (await this.db.user.findUnique({ where: { email } })) throw new BadRequestException("Email is already registered");
    const role = data.role && data.role !== "ADMIN" ? data.role : "FARMER";
    const user = await this.db.user.create({ data: { name: data.name, email, passwordHash: await bcrypt.hash(data.password, 10), role, phone: data.phone, county: data.county } });
    return this.issue(user);
  }
  async login(email: string, password: string) {
    const user = await this.db.user.findUnique({ where: { email: email.toLowerCase().trim() } });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) throw new UnauthorizedException("Invalid email or password");
    return this.issue(user);
  }
  private issue(user: any) {
    const accessToken = this.jwt.sign({ sub: user.id, role: user.role, email: user.email });
    const { passwordHash, ...safe } = user;
    return { accessToken, user: safe };
  }
}
class RegisterDto {
  @IsString() @MinLength(2) name!: string;
  @IsEmail() email!: string;
  @IsString() @MinLength(8) password!: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() county?: string;
  @IsOptional() @IsIn(["FARMER","BUYER"]) role?: string;
}
class LoginDto { @IsEmail() email!: string; @IsString() password!: string; }
class ProduceDto {
  @IsString() @MinLength(2) title!: string;
  @IsString() crop!: string;
  @IsString() @MinLength(5) description!: string;
  @IsNumber() @Min(0.1) quantity!: number;
  @IsOptional() @IsString() unit?: string;
  @IsNumber() @Min(0) pricePerUnit!: number;
  @IsString() county!: string;
  @IsOptional() @IsString() imageUrl?: string;
}
class EnquiryDto { @IsString() @MinLength(5) message!: string; @IsNumber() @Min(0.1) quantity!: number; }
class ArticleDto { @IsString() title!: string; @IsString() category!: string; @IsString() summary!: string; @IsString() content!: string; }
@Injectable()
class TokenGuard {
  constructor(private jwt: JwtService) {}
  canActivate(ctx: any) {
    const req = ctx.switchToHttp().getRequest();
    const header = req.headers.authorization || "";
    if (!header.startsWith("Bearer ")) throw new UnauthorizedException("Bearer token required");
    try { req.user = this.jwt.verify(header.slice(7)); return true; }
    catch { throw new UnauthorizedException("Invalid or expired token"); }
  }
}
@Injectable()
class RoleGuard {
  canActivate(ctx: any) {
    const req = ctx.switchToHttp().getRequest();
    const allowed = (Reflect.getMetadata("roles", ctx.getHandler()) || Reflect.getMetadata("roles", ctx.getClass())) as string[] | undefined;
    if (allowed && !allowed.includes(req.user?.role)) throw new ForbiddenException("Insufficient role");
    return true;
  }
}
const Roles = (...roles: string[]) => SetMetadata("roles", roles);
@Controller("health")
class HealthController { @Get() check() { return { status: "ok", service: "AgriLink API" }; } }
@Controller("auth")
class AuthController {
  constructor(private auth: AuthService) {}
  @Post("register") register(@Body() dto: RegisterDto) { return this.auth.register(dto); }
  @Post("login") login(@Body() dto: LoginDto) { return this.auth.login(dto.email, dto.password); }
}
@Controller("produce")
class ProduceController {
  constructor(private db: PrismaService) {}
  @Get() list(@Query("search") search?: string, @Query("county") county?: string, @Query("crop") crop?: string) {
    return this.db.produce.findMany({ where: { available: true, ...(county ? { county: { contains: county } } : {}), ...(crop ? { crop: { contains: crop } } : {}), ...(search ? { OR: [{ title: { contains: search } }, { crop: { contains: search } }, { description: { contains: search } }] } : {}) }, include: { farmer: { select: { id: true, name: true, county: true, phone: true } } }, orderBy: { createdAt: "desc" } });
  }
  @Get(":id") async one(@Param("id") id: string) { const item = await this.db.produce.findUnique({ where: { id }, include: { farmer: { select: { id: true, name: true, county: true, phone: true } } } }); if (!item) throw new NotFoundException("Produce not found"); return item; }
  @Post() @UseGuards(TokenGuard) create(@Req() req: any, @Body() dto: ProduceDto) {
    if (req.user.role !== "FARMER" && req.user.role !== "ADMIN") throw new ForbiddenException();
    return this.db.produce.create({ data: { ...dto, farmerId: req.user.sub } });
  }
  @Patch(":id") @UseGuards(TokenGuard) async update(@Req() req: any, @Param("id") id: string, @Body() dto: Partial<ProduceDto>) {
    const item = await this.db.produce.findUnique({ where: { id } }); if (!item) throw new NotFoundException();
    if (!canManageListing(req.user.sub, item.farmerId, req.user.role)) throw new ForbiddenException();
    return this.db.produce.update({ where: { id }, data: dto });
  }
  @Delete(":id") @UseGuards(TokenGuard) async remove(@Req() req: any, @Param("id") id: string) {
    const item = await this.db.produce.findUnique({ where: { id } }); if (!item) throw new NotFoundException();
    if (!canManageListing(req.user.sub, item.farmerId, req.user.role)) throw new ForbiddenException();
    await this.db.produce.delete({ where: { id } }); return { message: "Listing deleted" };
  }
}
@Controller("enquiries")
class EnquiryController {
  constructor(private db: PrismaService) {}
  @Post(":produceId") @UseGuards(TokenGuard) async create(@Req() req: any, @Param("produceId") produceId: string, @Body() dto: EnquiryDto) {
    if (req.user.role !== "BUYER") throw new ForbiddenException("Only buyers can send enquiries");
    const produce = await this.db.produce.findUnique({ where: { id: produceId } }); if (!produce || !produce.available) throw new NotFoundException("Listing unavailable");
    if (produce.farmerId === req.user.sub) throw new BadRequestException("You cannot enquire about your own listing");
    return this.db.enquiry.create({ data: { ...dto, buyerId: req.user.sub, produceId }, include: { produce: true } });
  }
  @Get("mine") @UseGuards(TokenGuard) mine(@Req() req: any) {
    return this.db.enquiry.findMany({ where: req.user.role === "BUYER" ? { buyerId: req.user.sub } : { produce: { farmerId: req.user.sub } }, include: { buyer: { select: { name: true, email: true, phone: true } }, produce: true }, orderBy: { createdAt: "desc" } });
  }
  @Patch(":id/status") @UseGuards(TokenGuard) async status(@Req() req: any, @Param("id") id: string, @Body("status") status: string) {
    if (!isValidEnquiryStatus(status)) throw new BadRequestException("Invalid status");
    const e = await this.db.enquiry.findUnique({ where: { id }, include: { produce: true } }); if (!e) throw new NotFoundException();
    if (e.produce.farmerId !== req.user.sub && req.user.role !== "ADMIN") throw new ForbiddenException();
    return this.db.enquiry.update({ where: { id }, data: { status } });
  }
}
@Controller("articles")
class ArticleController {
  constructor(private db: PrismaService) {}
  @Get() list() { return this.db.article.findMany({ orderBy: { createdAt: "desc" } }); }
  @Post() @UseGuards(TokenGuard, RoleGuard) @Roles("EXTENSION_OFFICER","ADMIN") create(@Req() req: any, @Body() dto: ArticleDto) { return this.db.article.create({ data: { ...dto, author: req.user.email } }); }
}
@Controller("insights")
class InsightsController {
  constructor(private db: PrismaService) {}
  @Get("prices") async prices() {
    const rows = await this.db.produce.groupBy({
      by: ["crop", "county", "unit"],
      where: { available: true },
      _avg: { pricePerUnit: true },
      _count: { id: true },
      orderBy: [{ crop: "asc" }, { county: "asc" }, { unit: "asc" }]
    });
    return rows.map(row => ({
      crop: row.crop,
      county: row.county,
      unit: row.unit,
      averageAskingPrice: row._avg.pricePerUnit || 0,
      listingCount: row._count.id
    }));
  }
}
@Controller("admin")
@UseGuards(TokenGuard, RoleGuard)
@Roles("ADMIN")
class AdminController {
  constructor(private db: PrismaService) {}
  @Get("overview") async overview() { const [users, listings, enquiries] = await Promise.all([this.db.user.count(), this.db.produce.count(), this.db.enquiry.count()]); return { users, listings, enquiries }; }
  @Get("users") users() { return this.db.user.findMany({ select: { id: true, name: true, email: true, role: true, county: true, createdAt: true }, orderBy: { createdAt: "desc" } }); }
  @Delete("produce/:id") remove(@Param("id") id: string) { return this.db.produce.delete({ where: { id } }); }
}
@Module({
  imports: [JwtModule.register({ secret: process.env.JWT_SECRET || "development-only-change-me", signOptions: { expiresIn: "8h" } })],
  controllers: [HealthController, AuthController, ProduceController, EnquiryController, ArticleController, InsightsController, AdminController],
  providers: [PrismaService, AuthService, TokenGuard, RoleGuard]
})
export class AppModule {}
