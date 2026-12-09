import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";
const prisma = new PrismaClient();
async function main() {
  const demoPassword = process.env.DEMO_PASSWORD;
  if (!demoPassword) throw new Error("DEMO_PASSWORD is required");
  const passwordHash = await bcrypt.hash(demoPassword, 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@agrilink.local" },
    update: {},
    create: { name: "AgriLink Administrator", email: "admin@agrilink.local", passwordHash, role: "ADMIN" }
  });
  const farmer = await prisma.user.upsert({
    where: { email: "farmer@agrilink.local" },
    update: {},
    create: { name: "Demo Farmer", email: "farmer@agrilink.local", passwordHash, role: "FARMER", county: "Kiambu", phone: "0700000001" }
  });
  await prisma.user.upsert({
    where: { email: "buyer@agrilink.local" },
    update: {},
    create: { name: "Demo Buyer", email: "buyer@agrilink.local", passwordHash, role: "BUYER", county: "Nairobi", phone: "0700000002" }
  });
  await prisma.user.upsert({
    where: { email: "extension@agrilink.local" },
    update: {},
    create: { name: "Demo Extension Officer", email: "extension@agrilink.local", passwordHash, role: "EXTENSION_OFFICER", county: "Kiambu" }
  });
  const listings = [
    { title: "Fresh red tomatoes", crop: "Tomatoes", description: "Freshly harvested tomatoes. Illustrative demo listing; confirm availability with the farmer.", quantity: 80, unit: "kg", pricePerUnit: 65, county: "Kiambu", farmerId: farmer.id },
    { title: "Quality dry maize", crop: "Maize", description: "Well-dried maize grain. Illustrative demo listing; confirm availability with the farmer.", quantity: 250, unit: "kg", pricePerUnit: 48, county: "Kiambu", farmerId: farmer.id },
    { title: "Ripe Hass avocados", crop: "Avocado", description: "Sorted Hass avocados. Illustrative demo listing; confirm availability with the farmer.", quantity: 120, unit: "kg", pricePerUnit: 90, county: "Kiambu", farmerId: farmer.id }
  ];
  for (const listing of listings) {
    if (!(await prisma.produce.findFirst({ where: { title: listing.title, farmerId: farmer.id } }))) {
      await prisma.produce.create({ data: listing });
    }
  }
  const articles = [
    { title: "Soil health starts with testing", category: "Soil management", summary: "Understand your soil before choosing fertiliser.", content: "Soil testing helps farmers understand pH and nutrient levels. Use a recognised local soil-testing service and follow recommendations for your crop.", author: "AgriLink Extension Desk" },
    { title: "Post-harvest handling for fresh produce", category: "Post-harvest", summary: "Reduce losses through careful harvesting and storage.", content: "Harvest at the right maturity, handle produce gently, sort damaged items and use clean, ventilated storage. Requirements differ by crop.", author: "AgriLink Extension Desk" },
    { title: "Integrated pest management", category: "Crop protection", summary: "Monitor fields and use safe, integrated control methods.", content: "Inspect crops regularly, identify pests correctly, encourage beneficial organisms and use approved controls according to label directions.", author: "AgriLink Extension Desk" }
  ];
  for (const article of articles) {
    if (!(await prisma.article.findFirst({ where: { title: article.title } }))) await prisma.article.create({ data: article });
  }
  console.log("Seed complete. Demo accounts created or already present.");
  console.log("admin@agrilink.local | farmer@agrilink.local | buyer@agrilink.local | extension@agrilink.local");
}
main().catch(error => { console.error(error); process.exit(1); }).finally(() => prisma.$disconnect());
