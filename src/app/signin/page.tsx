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

      if (res.status === 401) throw new Error("Invalid API key");
      if (!res.ok) throw new Error("Could not verify key");

      localStorage.setItem("route_api_key", key);
      window.location.href = "/dashboard";
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: "var(--color-bg-alt)" }}>
      <div className="max-w-sm w-full">
        <div className="text-center mb-8">
          <Link href="/" className="text-lg font-semibold tracking-tight" style={{ color: "var(--color-primary)" }}>
            Route
          </Link>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm" style={{ border: "1px solid var(--color-border)" }}>
          <h1 className="text-xl font-bold mb-1" style={{ color: "var(--color-primary)" }}>Log in</h1>
          <p className="text-sm mb-6" style={{ color: "var(--color-muted)" }}>
            Enter your API key to access your dashboard.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--color-primary)" }}>
                API Key
              </label>
              <input
                type="password"
                required
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="route_..."
                className="w-full px-3 py-2.5 rounded-xl text-sm font-mono placeholder-zinc-400 focus:outline-none focus:ring-2 transition-all"
                style={{ border: "1px solid var(--color-border)", color: "var(--color-primary)", backgroundColor: "white" }}
              />
            </div>

            {error && (
              <p className="text-xs rounded-lg px-3 py-2" style={{ color: "#b91c1c", backgroundColor: "#fef2f2", border: "1px solid #fecaca" }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 text-white text-sm font-semibold rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98] shadow-sm"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              {loading ? "Verifying..." : "Log in"}
            </button>
          </form>

          <p className="text-xs text-center mt-5" style={{ color: "var(--color-muted)" }}>
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-medium transition-colors" style={{ color: "var(--color-primary-light)" }}>
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
