import { NextRequest, NextResponse } from "next/server";

/**
 * x402 payment initiation endpoint.
 *
 * This returns a 402 Payment Required response with the x402 headers,
 * telling the buyer's wallet to generate a Permit2 signature.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { invoiceId, amount, token, chainId, receiverAddress } = body;

    if (!invoiceId || !amount) {
      return NextResponse.json(
        { error: "invoiceId and amount are required" },
        { status: 400 }
      );
    }

    const settleUrl = `${request.nextUrl.origin}/api/x402/settle`;

    // Return 402 with x402 headers — wallet detects this and prompts user to sign
    return NextResponse.json(
      {
        error: "Payment Required",
        message: "Send payment via x402 to complete checkout",
        x402: {
          version: "1.0",
          paymentId: invoiceId,
          amount,
          token: token || "USDT",
          chainId: chainId || 137,
          settleUrl,
          receiver: receiverAddress || process.env.NEXT_PUBLIC_FACILITATOR_ADDRESS,
        },
      },
      { status: 402 }
    );
  } catch (error) {
    console.error("x402 initiate error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
