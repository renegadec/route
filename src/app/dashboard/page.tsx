"use client";

import { useState, useEffect } from "react";

interface DashboardStats {
  totalInvoices: number;
  pendingInvoices: number;
  confirmedInvoices: number;
  totalVolume: number;
  settledVolume: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [apiKey, setApiKey] = useState<string | null>(null);

  useEffect(() => {
    const key = localStorage.getItem("route_api_key");
    setApiKey(key);
  }, []);

  useEffect(() => {
    if (!apiKey) {
      setLoading(false);
      return;
    }

    fetch("/api/dashboard/stats", {
      headers: { Authorization: `Bearer ${apiKey}` },
    })
      .then((r) => r.json())
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [apiKey]);

  if (!apiKey) {
    return (
      <div className="text-center py-24">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 mb-3">
          Welcome to Route
        </h1>
        <p className="text-sm text-zinc-500 mb-8 max-w-sm mx-auto">
          Your API key is not configured. Set it up in Settings to get started.
        </p>
        <a
          href="/dashboard/settings"
          className="inline-flex items-center px-4 py-2 bg-zinc-900 text-white text-sm font-medium rounded-lg hover:bg-zinc-800 transition-colors"
        >
          Go to Settings
        </a>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="bg-white rounded-xl border border-zinc-100 p-5 animate-pulse">
            <div className="h-3 w-16 bg-zinc-100 rounded mb-3" />
            <div className="h-7 w-24 bg-zinc-100 rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-xl font-semibold tracking-tight text-zinc-900 mb-6">
        Dashboard
      </h1>

      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <StatCard
            label="Total Invoices"
            value={stats.totalInvoices.toString()}
          />
          <StatCard
            label="Pending"
            value={stats.pendingInvoices.toString()}
          />
          <StatCard
            label="Confirmed"
            value={stats.confirmedInvoices.toString()}
          />
          <StatCard
            label="Volume (Total)"
            value={`$${stats.totalVolume.toFixed(2)}`}
          />
          <StatCard
            label="Volume (Settled)"
            value={`$${stats.settledVolume.toFixed(2)}`}
          />
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-xl border border-zinc-100 p-5">
      <p className="text-xs font-medium text-zinc-400 uppercase tracking-wider mb-1">
        {label}
      </p>
      <p className="text-2xl font-bold tracking-tight text-zinc-900">
        {value}
      </p>
    </div>
  );
}
