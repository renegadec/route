"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

interface Invoice {
  id: string;
  amount: number;
  token: string;
  status: string;
  description: string | null;
}

export default function CheckoutPage() {
  const params = useParams();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    if (!params.id) return;
    fetchInvoice();
  }, [params.id]);

  async function fetchInvoice() {
    try {
      const res = await fetch(`/api/invoices/${params.id}`);
      if (res.status === 404) throw new Error("Invoice not found");
      if (!res.ok) throw new Error("Failed to load invoice");
      setInvoice(await res.json());
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function handlePayment() {
    if (!invoice) return;
    setPaying(true);
    try {
      const res = await fetch("/api/x402", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invoiceId: invoice.id,
          amount: String(Math.round(invoice.amount * 1_000_000)),
          chainId: 137,
        }),
      });
      if (res.status === 402) {
        startPolling(invoice.id);
      } else {
        const data = await res.json();
        setError(data.error || "Payment initiation failed");
      }
    } catch {
      setError("Failed to initiate payment");
    } finally {
      setPaying(false);
    }
  }

  function startPolling(invoiceId: string) {
    const interval = setInterval(async () => {
      try {
        const res = await fetch(`/api/invoices/${invoiceId}`);
        const data = await res.json();
        if (data.status === "confirmed") {
          setInvoice(data);
          clearInterval(interval);
          setError(null);
        } else if (data.status === "failed") {
          clearInterval(interval);
          setError("Payment failed");
        }
      } catch { /* retry */ }
    }, 2000);
    setTimeout(() => clearInterval(interval), 120000);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="animate-pulse text-sm text-zinc-500">Loading...</div>
      </div>
    );
  }

  if (error && !invoice) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
            <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="text-lg font-semibold text-white mb-1">Error</h1>
          <p className="text-sm text-zinc-400">{error}</p>
        </div>
      </div>
    );
  }

  if (!invoice) return null;

  const isComplete = invoice.status === "confirmed" || invoice.status === "settled";

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="max-w-sm w-full">
        {/* Brand */}
        <div className="text-center mb-8">
          <span className="text-lg font-semibold tracking-tight text-white">Route</span>
        </div>

        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-6">
          {isComplete ? (
            <div className="text-center py-6">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 rounded-full mb-4">
                <svg className="w-7 h-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-white mb-1">Payment confirmed</h2>
              <p className="text-sm text-zinc-400">Transaction is being processed.</p>
            </div>
          ) : (
            <>
              <div className="text-center mb-6">
                {invoice.description && (
                  <p className="text-xs text-zinc-500 uppercase tracking-[0.12em] mb-2">
                    {invoice.description}
                  </p>
                )}
                <p className="text-5xl font-bold tracking-tight text-white">
                  ${invoice.amount.toFixed(2)}
                </p>
                <p className="text-sm text-zinc-500 mt-1 font-mono">{invoice.token} · Polygon</p>
              </div>

              <button
                onClick={handlePayment}
                disabled={paying}
                className="w-full py-3.5 bg-emerald-500 text-zinc-950 rounded-xl text-sm font-semibold hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98]"
              >
                {paying ? "Connecting wallet..." : "Pay with crypto"}
              </button>

              {error && (
                <p className="text-xs text-red-400 text-center mt-3">{error}</p>
              )}

              <p className="text-xs text-zinc-600 text-center mt-4">
                Secured on Polygon · Gas sponsored by Route
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
