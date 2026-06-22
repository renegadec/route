"use client";

import { useState, useEffect } from "react";

interface Invoice {
  id: string;
  amount: number;
  token: string;
  status: string;
  description: string | null;
  txHash: string | null;
  createdAt: string;
}

const statusStyles: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-emerald-50 text-emerald-700 border-emerald-200",
  settled: "bg-blue-50 text-blue-700 border-blue-200",
  failed: "bg-red-50 text-red-700 border-red-200",
};

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiKey, setApiKey] = useState<string | null>(null);

  useEffect(() => {
    const key = localStorage.getItem("route_api_key");
    setApiKey(key);
  }, []);

  useEffect(() => {
    if (!apiKey) return;
    fetch("/api/invoices", {
      headers: { Authorization: `Bearer ${apiKey}` },
    })
      .then((r) => r.json())
      .then((data) => setInvoices(data.invoices || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [apiKey]);

  if (loading) {
    return (
      <div>
        <h1 className="text-xl font-semibold tracking-tight mb-6" style={{ color: "var(--color-primary)" }}>
          Invoices
        </h1>
        <div className="bg-white rounded-xl p-8 text-center text-sm" style={{ border: "1px solid var(--color-border)", color: "var(--color-muted)" }}>
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-xl font-semibold tracking-tight mb-6" style={{ color: "var(--color-primary)" }}>
        Invoices
      </h1>

      {invoices.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center" style={{ border: "1px solid var(--color-border)" }}>
          <p className="text-sm" style={{ color: "var(--color-muted)" }}>No invoices yet.</p>
          <p className="text-xs mt-1" style={{ color: "#c0c0cc" }}>
            Create one via the API to see it here.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl overflow-hidden" style={{ border: "1px solid var(--color-border)" }}>
          <table className="min-w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: "var(--color-muted)" }}>
                  Invoice
                </th>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: "var(--color-muted)" }}>
                  Amount
                </th>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: "var(--color-muted)" }}>
                  Status
                </th>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: "var(--color-muted)" }}>
                  Date
                </th>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: "var(--color-muted)" }}>
                  Transaction
                </th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: "var(--color-border)" }}>
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-5 py-4 text-sm font-mono" style={{ color: "var(--color-primary)" }}>
                    {inv.id.slice(0, 10)}
                  </td>
                  <td className="px-5 py-4 text-sm font-medium" style={{ color: "var(--color-primary)" }}>
                    ${inv.amount.toFixed(2)}{" "}
                    <span style={{ color: "var(--color-muted)" }} className="font-normal">{inv.token}</span>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${
                        statusStyles[inv.status] || "bg-zinc-50 text-zinc-600 border-zinc-200"
                      }`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-sm" style={{ color: "var(--color-muted)" }}>
                    {new Date(inv.createdAt).toLocaleDateString("en-ZW", {
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td className="px-5 py-4 text-sm font-mono max-w-[160px] truncate" style={{ color: "#c0c0cc" }}>
                    {inv.txHash ? `${inv.txHash.slice(0, 12)}...` : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
