import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { settleX402Payment, checkGasBalance } from "@/lib/x402";

/**
 * x402 settlement endpoint.
 *
 * Called after the buyer's wallet has signed a Permit2 approval.
 * This endpoint submits the on-chain transaction, paying gas from the facilitator wallet.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { paymentId, amount, token, chainId, buyerSignature, expiry } = body;

    if (!paymentId || !amount || !token || !chainId || !buyerSignature) {
      return NextResponse.json(
        { error: "Missing required fields: paymentId, amount, token, chainId, buyerSignature" },
        { status: 400 }
      );
    }

    // Verify invoice exists and is still pending
    const invoice = await prisma.invoice.findUnique({
      where: { id: paymentId },
    });

    if (!invoice) {
      return NextResponse.json(
        { error: "Invoice not found", paymentId },
        { status: 404 }
      );
    }

    if (invoice.status !== "pending") {
      return NextResponse.json(
        { error: `Invoice already ${invoice.status}` },
        { status: 409 }
      );
    }

    // Load facilitator wallet config
    const facilitatorKey = process.env.FACILITATOR_PRIVATE_KEY;
    const rpcUrl = process.env.POLYGON_RPC_URL || "https://polygon-rpc.com";

    if (!facilitatorKey) {
      return NextResponse.json(
        { error: "Facilitator wallet not configured" },
        { status: 500 }
      );
    }

    // Check gas balance before proceeding
    const gasCheck = await checkGasBalance({
      walletPrivateKey: facilitatorKey as `0x${string}`,
      rpcUrl,
      chainId: chainId || 137,
    });

    if (!gasCheck.sufficient) {
      return NextResponse.json(
        { error: "Facilitator wallet low on gas — contact admin" },
        { status: 503 }
      );
    }

    // Submit the x402 settlement
    const result = await settleX402Payment(
      {
        walletPrivateKey: facilitatorKey as `0x${string}`,
        rpcUrl,
        chainId: chainId || 137,
      },
      { paymentId, amount, token, chainId: chainId || 137, buyerSignature, expiry: expiry || 0 }
    );

    if (!result.success) {
      // Mark invoice as failed
      await prisma.invoice.update({
        where: { id: paymentId },
        data: { status: "failed" },
      });

      return NextResponse.json(
        { error: result.error || "Settlement failed" },
        { status: 400 }
      );
    }

    // Update invoice as confirmed
    const updatedInvoice = await prisma.invoice.update({
      where: { id: paymentId },
      data: {
        status: "confirmed",
        txHash: result.txHash,
        confirmedAt: new Date(),
        buyerWallet: body.buyerWallet || null,
      },
    });

    return NextResponse.json({
      success: true,
      invoiceId: updatedInvoice.id,
      txHash: result.txHash,
      status: "confirmed",
    });
  } catch (error) {
    console.error("x402 settle error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
