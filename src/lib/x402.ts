import { createWalletClient, http, publicActions, parseUnits, erc20Abi } from "viem";
import { polygon } from "viem/chains";

// --- Types ---

export interface X402SettleRequest {
  paymentId: string;
  amount: string; // amount in smallest units e.g. "20000000" for $20 USDT (6 decimals)
  token: string; // contract address of the token
  chainId: number;
  buyerSignature: string; // Permit2 signed approval
  expiry: number; // unix timestamp
}

export interface X402SettleResponse {
  success: boolean;
  txHash?: string;
  error?: string;
}

// --- Constants ---

const USDT_POLYGON = "0xc2132D05D31c914a87C6611C10748AEb04B58e8F";

// --- Facilitator ---

export interface FacilitatorConfig {
  walletPrivateKey: `0x${string}`;
  rpcUrl: string;
  chainId: number;
}

/**
 * Create a viem wallet client for the facilitator (gas sponsor).
 */
function createFacilitatorClient(config: FacilitatorConfig) {
  const chain = config.chainId === 137 ? polygon : undefined;
  return createWalletClient({
    account: config.walletPrivateKey as `0x${string}`,
    chain,
    transport: http(config.rpcUrl),
  }).extend(publicActions);
}

/**
 * Settle an x402 payment: submit the signed Permit2 transfer from buyer to facilitator wallet.
 *
 * The buyer must have already signed a Permit2 approval allowing the facilitator
 * to transfer `amount` of `token` from their wallet.
 *
 * This submits that approval on-chain, paying gas from the facilitator wallet.
 */
export async function settleX402Payment(
  config: FacilitatorConfig,
  request: X402SettleRequest
): Promise<X402SettleResponse> {
  try {
    const client = createFacilitatorClient(config);
    const facilitatorAddress = await client.account.address;

    // Verify the expiry
    if (request.expiry < Math.floor(Date.now() / 1000)) {
      return { success: false, error: "Payment authorisation has expired" };
    }

    // Submit the Permit2 transferFrom
    const txHash = await client.sendTransaction({
      to: request.token as `0x${string}`, // USDT contract
      data: `0x${request.buyerSignature}`, // Signed permit data
      gas: BigInt(100000), // 100k gas should be plenty for USDT transfer
    });

    // Wait for confirmation (2 blocks on Polygon)
    const receipt = await client.waitForTransactionReceipt({
      hash: txHash,
      confirmations: 2,
      pollingInterval: 1000,
    });

    if (receipt.status === "success") {
      return { success: true, txHash: receipt.transactionHash };
    } else {
      return { success: false, error: "Transaction reverted" };
    }
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return { success: false, error: message };
  }
}

/**
 * Check if a facilitator wallet has enough gas token to sponsor transactions.
 */
export async function checkGasBalance(
  config: FacilitatorConfig
): Promise<{ balance: bigint; sufficient: boolean }> {
  const client = createFacilitatorClient(config);
  const facilitatorAddress = await client.account.address;
  const balance = await client.getBalance({ address: facilitatorAddress });

  // Polygon: ~0.001 MATIC per tx, keep at least 0.1 MATIC as buffer
  const minBalance = parseUnits("0.1", 18);
  return {
    balance,
    sufficient: balance >= minBalance,
  };
}
