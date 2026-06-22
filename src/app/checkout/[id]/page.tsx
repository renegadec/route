"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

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
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "var(--color-bg-alt)" }}>
        <div className="animate-pulse text-sm" style={{ color: "var(--color-muted)" }}>Loading...</div>
      </div>
    );
  }

  if (error && !invoice) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: "var(--color-bg-alt)" }}>
        <div className="text-center">
          <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: "#fef2f2" }}>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: "#b91c1c" }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h1 className="text-lg font-semibold mb-1" style={{ color: "var(--color-primary)" }}>Error</h1>
          <p className="text-sm" style={{ color: "var(--color-muted)" }}>{error}</p>
        </div>
      </div>
    );
  }

  if (!invoice) return null;

  const isComplete = invoice.status === "confirmed" || invoice.status === "settled";

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: "var(--color-bg-alt)" }}>
      <div className="max-w-sm w-full">
        <div className="text-center mb-8">
          <Link href="/" className="text-lg font-semibold tracking-tight" style={{ color: "var(--color-primary)" }}>
            Route
          </Link>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm" style={{ border: "1px solid var(--color-border)" }}>
          {isComplete ? (
            <div className="text-center py-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ backgroundColor: "var(--color-primary-bg)" }}>
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: "var(--color-primary)" }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-bold mb-1" style={{ color: "var(--color-primary)" }}>Payment confirmed</h2>
              <p className="text-sm" style={{ color: "var(--color-muted)" }}>Transaction is being processed.</p>
            </div>
          ) : (
            <>
              <div className="text-center mb-6">
                {invoice.description && (
                  <p className="text-xs uppercase tracking-[0.12em] mb-2" style={{ color: "var(--color-muted)" }}>
                    {invoice.description}
                  </p>
                )}
                <p className="text-5xl font-bold tracking-tight" style={{ color: "var(--color-primary)" }}>
                  ${invoice.amount.toFixed(2)}
                </p>
                <p className="text-sm mt-1" style={{ color: "var(--color-muted)" }}>Payment via Route</p>
              </div>

              <button
                onClick={handlePayment}
                disabled={paying}
                className="w-full py-3.5 text-white rounded-xl text-sm font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98] shadow-sm"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                {paying ? "Processing..." : "Pay now"}
              </button>

              {error && (
                <p className="text-xs text-center mt-3 rounded-lg px-3 py-2" style={{ color: "#b91c1c", backgroundColor: "#fef2f2", border: "1px solid #fecaca" }}>
                  {error}
                </p>
              )}

              <p className="text-xs text-center mt-4" style={{ color: "var(--color-muted)" }}>
                Secured payment via Route
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
