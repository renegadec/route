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
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900 mb-6">
          Invoices
        </h1>
        <div className="bg-white rounded-xl border border-zinc-100 p-8 text-center text-sm text-zinc-400">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-xl font-semibold tracking-tight text-zinc-900 mb-6">
        Invoices
      </h1>

      {invoices.length === 0 ? (
        <div className="bg-white rounded-xl border border-zinc-100 p-12 text-center">
          <p className="text-sm text-zinc-400">No invoices yet.</p>
          <p className="text-xs text-zinc-300 mt-1">
            Create one via the API to see it here.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-zinc-100 overflow-hidden">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-zinc-100">
                <th className="px-5 py-3 text-left text-xs font-medium text-zinc-400 uppercase tracking-wider">
                  Invoice
                </th>
                <th className="px-5 py-3 text-left text-xs font-medium text-zinc-400 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-5 py-3 text-left text-xs font-medium text-zinc-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-5 py-3 text-left text-xs font-medium text-zinc-400 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-5 py-3 text-left text-xs font-medium text-zinc-400 uppercase tracking-wider">
                  Transaction
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-zinc-50 transition-colors">
                  <td className="px-5 py-4 text-sm font-mono text-zinc-800">
                    {inv.id.slice(0, 10)}
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-zinc-900">
                    ${inv.amount.toFixed(2)}{" "}
                    <span className="text-zinc-400 font-normal">{inv.token}</span>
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
                  <td className="px-5 py-4 text-sm text-zinc-500">
                    {new Date(inv.createdAt).toLocaleDateString("en-ZW", {
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td className="px-5 py-4 text-sm font-mono text-zinc-300 max-w-[160px] truncate">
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
