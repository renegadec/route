import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyApiKey, extractApiKey } from "@/lib/api-keys";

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

    const invoices = await prisma.invoice.findMany({
      where: { merchantId: merchant.id },
    });

    const stats = {
      totalInvoices: invoices.length,
      pendingInvoices: invoices.filter((i) => i.status === "pending").length,
      confirmedInvoices: invoices.filter((i) => i.status === "confirmed").length,
      totalVolume: invoices
        .filter((i) => i.status === "confirmed" || i.status === "settled")
        .reduce((sum, i) => sum + i.amount, 0),
      settledVolume: invoices
        .filter((i) => i.status === "settled")
        .reduce((sum, i) => sum + i.amount, 0),
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error("Dashboard stats error:", error);
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}
