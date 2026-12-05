import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";
const prisma = new PrismaClient();
async function main() {
  const passwordHash = await bcrypt.hash("AgriLinkDemo123!", 10);
  await prisma.user.upsert({
    where: { email: "admin@agrilink.local" },
    update: {},
    create: { name: "AgriLink Administrator", email: "admin@agrilink.local", passwordHash, role: "ADMIN" }
  });
  const articles = [
    { title: "Soil health starts with testing", category: "Soil management", summary: "Understand your soil before choosing fertiliser.", content: "Soil testing helps farmers understand pH and nutrient levels. Use a recognised local soil-testing service and follow recommendations for your crop.", author: "AgriLink Extension Desk" },
    { title: "Post-harvest handling for fresh produce", category: "Post-harvest", summary: "Reduce losses through careful harvesting and storage.", content: "Harvest at the right maturity, handle produce gently, sort damaged items and use clean, ventilated storage. Requirements differ by crop.", author: "AgriLink Extension Desk" },
    { title: "Integrated pest management", category: "Crop protection", summary: "Monitor fields and use safe, integrated control methods.", content: "Inspect crops regularly, identify pests correctly, encourage beneficial organisms and use approved controls according to label directions.", author: "AgriLink Extension Desk" }
  ];
  for (const article of articles) {
    const exists = await prisma.article.findFirst({ where: { title: article.title } });
    if (!exists) await prisma.article.create({ data: article });
  }
  console.log("Seed complete. Demo admin: admin@agrilink.local / AgriLinkDemo123!");
}
main().finally(() => prisma.$disconnect());
