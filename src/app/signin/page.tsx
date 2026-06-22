"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

export default function SigninPage() {
  const [apiKey, setApiKey] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const key = apiKey.trim();
    if (!key) {
      setError("Please enter your API key");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/dashboard/stats", {
        headers: { Authorization: `Bearer ${key}` },
      });

      if (res.status === 401) {
        throw new Error("Invalid API key");
      }

      if (!res.ok) {
        throw new Error("Could not verify key");
      }

      localStorage.setItem("route_api_key", key);
      window.location.href = "/dashboard";
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center px-4">
      <div className="max-w-sm w-full">
        <div className="text-center mb-8">
          <Link href="/" className="text-lg font-semibold tracking-tight text-zinc-900">
            Route
          </Link>
        </div>

        <div className="bg-white rounded-2xl border border-zinc-200 p-8 shadow-sm">
          <h1 className="text-xl font-bold text-zinc-900 mb-1">Sign in</h1>
          <p className="text-sm text-zinc-500 mb-6">
            Enter your API key to access your dashboard.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-1.5">
                API Key
              </label>
              <input
                type="password"
                required
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="route_..."
                className="w-full px-3 py-2.5 border border-zinc-200 rounded-xl text-sm text-zinc-900 font-mono placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
            </div>

            {error && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 bg-emerald-600 text-white text-sm font-semibold rounded-xl hover:bg-emerald-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98] shadow-sm"
            >
              {loading ? "Verifying..." : "Sign in"}
            </button>
          </form>

          <p className="text-xs text-zinc-400 text-center mt-5">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-emerald-600 hover:text-emerald-700 font-medium transition-colors">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
