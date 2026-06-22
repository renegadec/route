import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateApiKey } from "@/lib/api-keys";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { businessName, email, phone, ecoCashNumber, bankAccount, bankName, usdtWallet } = body;

    // Validation
    if (!businessName || !email || !phone) {
      return NextResponse.json(
        { error: "businessName, email, and phone are required" },
        { status: 400 }
      );
    }

    // Generate API key
    const { fullKey, hash, prefix } = generateApiKey();

    // Create merchant
    const merchant = await prisma.merchant.create({
      data: {
        businessName,
        email,
        phone,
        ecoCashNumber,
        bankAccount,
        bankName,
        usdtWallet,
        apiKey: fullKey,
        apiKeyPrefix: prefix,
        apiKeyHash: hash,
      },
    });

    return NextResponse.json(
      {
        id: merchant.id,
        businessName: merchant.businessName,
        email: merchant.email,
        apiKey: fullKey, // Only returned on creation
        apiKeyPrefix: merchant.apiKeyPrefix,
        feePercent: merchant.feePercent,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create merchant error:", error);
    return NextResponse.json(
      { error: "Failed to create merchant" },
      { status: 500 }
    );
  }
}
