import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyApiKey, extractApiKey } from "@/lib/api-keys";

/**
 * Create a new invoice (merchant-facing, API key auth).
 */
export async function POST(request: NextRequest) {
  try {
    const apiKey = extractApiKey(request.headers.get("authorization"));
    if (!apiKey) {
      return NextResponse.json({ error: "Missing API key" }, { status: 401 });
    }

    // Find merchant by checking all active merchants
    const merchants = await prisma.merchant.findMany({
      where: { active: true },
    });

    const merchant = merchants.find((m) => verifyApiKey(apiKey, m.apiKeyHash));
    if (!merchant) {
      return NextResponse.json({ error: "Invalid API key" }, { status: 401 });
    }

    const body = await request.json();
    const { amount, token, description, metadata } = body;

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: "Valid amount is required" },
        { status: 400 }
      );
    }

    const invoice = await prisma.invoice.create({
      data: {
        merchantId: merchant.id,
        amount,
        amountToken: String(Math.round(amount * 1_000_000)), // USDT has 6 decimals
        token: token || "USDT",
        tokenAddress: token || undefined,
        chainId: 137, // Polygon default
        description: description || null,
        metadata: metadata || undefined,
        status: "pending",
      },
    });

    // Generate checkout URL
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || request.nextUrl.origin;
    const paymentUrl = `${baseUrl}/checkout/${invoice.id}`;

    await prisma.invoice.update({
      where: { id: invoice.id },
      data: { paymentUrl },
    });

    return NextResponse.json(
      {
        id: invoice.id,
        amount: invoice.amount,
        token: invoice.token,
        status: invoice.status,
        paymentUrl,
        expiresAt: invoice.expiresAt,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create invoice error:", error);
    return NextResponse.json(
      { error: "Failed to create invoice" },
      { status: 500 }
    );
  }
}

/**
 * List invoices for a merchant (API key auth).
 */
export async function GET(request: NextRequest) {
  try {
    const apiKey = extractApiKey(request.headers.get("authorization"));
    if (!apiKey) {
      return NextResponse.json({ error: "Missing API key" }, { status: 401 });
    }

    const merchants = await prisma.merchant.findMany({
      where: { active: true },
    });

    const merchant = merchants.find((m) => verifyApiKey(apiKey, m.apiKeyHash));
    if (!merchant) {
      return NextResponse.json({ error: "Invalid API key" }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get("status");
    const limit = Math.min(Number(searchParams.get("limit")) || 50, 100);
    const offset = Number(searchParams.get("offset")) || 0;

    const where: Record<string, unknown> = { merchantId: merchant.id };
    if (status) where.status = status;

    const [invoices, total] = await Promise.all([
      prisma.invoice.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: limit,
        skip: offset,
      }),
      prisma.invoice.count({ where }),
    ]);

    return NextResponse.json({ invoices, total, limit, offset });
  } catch (error) {
    console.error("List invoices error:", error);
    return NextResponse.json(
      { error: "Failed to list invoices" },
      { status: 500 }
    );
  }
}
