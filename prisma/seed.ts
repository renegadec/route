import { PrismaClient } from "@prisma/client";
import { randomBytes } from "crypto";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

function generateApiKey(): { fullKey: string; hash: string; prefix: string } {
  const raw = randomBytes(24).toString("hex");
  const fullKey = `route_${raw}`;
  const prefix = fullKey.slice(0, 8);
  const hash = bcrypt.hashSync(fullKey, 10);
  return { fullKey, hash, prefix };
}

async function main() {
  console.log("🌱 Seeding database...\n");

  const { fullKey, hash, prefix } = generateApiKey();

  const merchant = await prisma.merchant.upsert({
    where: { email: "test@example.com" },
    update: {},
    create: {
      businessName: "Test Business",
      email: "test@example.com",
      phone: "+263700000000",
      apiKey: fullKey,
      apiKeyPrefix: prefix,
      apiKeyHash: hash,
      ecoCashNumber: "0772000000",
      bankName: "CBZ",
      bankAccount: "1234567890",
    },
  });

  console.log(`✅ Merchant: ${merchant.businessName}`);
  console.log(`🔑 API Key: ${fullKey}`);
  console.log(`🔑 Prefix: ${prefix}`);

  const invoices = [
    { amount: 20.0, description: "Web development consultation" },
    { amount: 50.0, description: "Domain registration + hosting" },
    { amount: 150.0, description: "E-commerce setup deposit" },
  ];

  for (const inv of invoices) {
    const invoice = await prisma.invoice.create({
      data: {
        merchantId: merchant.id,
        amount: inv.amount,
        amountToken: String(Math.round(inv.amount * 1_000_000)),
        token: "USDT",
        chainId: 137,
        description: inv.description,
        status: "pending",
        paymentUrl: `http://localhost:3000/checkout/fake-${merchant.id}`,
      },
    });
    console.log(`  📄 $${inv.amount} — ${inv.description} (${invoice.id})`);
  }

  console.log(`\n🎉 Seed complete!`);
}

main()
  .catch((e) => {
    console.error("❌ Seed error:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
