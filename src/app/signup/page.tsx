"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

export default function SignupPage() {
  const [step, setStep] = useState<"form" | "success">("form");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [form, setForm] = useState({
    businessName: "",
    email: "",
    phone: "",
    ecoCashNumber: "",
    usdtWallet: "",
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/merchants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: form.businessName,
          email: form.email,
          phone: form.phone,
          ecoCashNumber: form.ecoCashNumber || undefined,
          usdtWallet: form.usdtWallet || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Registration failed");
      }

      // Save API key to localStorage and show success
      localStorage.setItem("route_api_key", data.apiKey);
      setApiKey(data.apiKey);
      setStep("success");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  if (step === "success") {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <span className="text-lg font-semibold tracking-tight text-white">Route</span>
          </div>

          <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/10 rounded-full mb-5">
              <svg className="w-7 h-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h1 className="text-2xl font-bold text-white mb-2">You&apos;re in</h1>
            <p className="text-sm text-zinc-400 mb-6">
              Your merchant account is ready. This is your API key — save it somewhere safe.
            </p>

            <div className="bg-zinc-950 rounded-xl border border-zinc-800 p-4 mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-wider">
                  API Key
                </span>
                <button
                  onClick={() => navigator.clipboard.writeText(apiKey)}
                  className="text-[11px] font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  Copy
                </button>
              </div>
              <p className="text-sm font-mono text-zinc-300 break-all select-all">
                {apiKey}
              </p>
            </div>

            <p className="text-xs text-zinc-600 mb-6">
              We don&apos;t store this key in plain text. If you lose it, you&apos;ll need to generate a new one.
            </p>

            <Link
              href="/dashboard"
              className="inline-flex w-full justify-center px-4 py-3 bg-emerald-500 text-zinc-950 text-sm font-semibold rounded-xl hover:bg-emerald-400 transition-all active:scale-[0.98]"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Brand */}
        <div className="text-center mb-8">
          <Link href="/" className="text-lg font-semibold tracking-tight text-white">
            Route
          </Link>
        </div>

        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-8">
          <h1 className="text-xl font-bold text-white mb-1">Create your account</h1>
          <p className="text-sm text-zinc-400 mb-6">
            Start accepting crypto payments in minutes.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Business name */}
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Business name
              </label>
              <input
                type="text"
                required
                value={form.businessName}
                onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                placeholder="Your Business"
                className="w-full px-3 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@business.com"
                className="w-full px-3 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                Phone number
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+263 77 123 4567"
                className="w-full px-3 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all"
              />
            </div>

            {/* Divider */}
            <div className="pt-2">
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider mb-3">
                Payout preferences <span className="text-zinc-700 normal-case tracking-normal">(optional)</span>
              </p>
            </div>

            {/* EcoCash */}
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                EcoCash number
              </label>
              <input
                type="tel"
                value={form.ecoCashNumber}
                onChange={(e) => setForm({ ...form, ecoCashNumber: e.target.value })}
                placeholder="+263 77 123 4567"
                className="w-full px-3 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all"
              />
            </div>

            {/* USDT Wallet */}
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                USDT wallet address
              </label>
              <input
                type="text"
                value={form.usdtWallet}
                onChange={(e) => setForm({ ...form, usdtWallet: e.target.value })}
                placeholder="0x... or T..."
                className="w-full px-3 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500/60 transition-all"
              />
            </div>

            {error && (
              <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 bg-emerald-500 text-zinc-950 text-sm font-semibold rounded-xl hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98] mt-2"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="text-xs text-zinc-600 text-center mt-5">
            Already have an account?{" "}
            <Link href="/signin" className="text-emerald-400 hover:text-emerald-300 transition-colors">
              Sign in
            </Link>
          </p>
        </div>

        <p className="text-[11px] text-zinc-700 text-center mt-4">
          By creating an account, you agree to our Terms of Service.
        </p>
      </div>
    </div>
  );
}
