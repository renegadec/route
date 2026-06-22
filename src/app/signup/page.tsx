"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

export default function SignupPage() {
  const [step, setStep] = useState<"form" | "success">("form");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    businessName: "",
    email: "",
    phone: "",
    ecoCashNumber: "",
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
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Registration failed");
      }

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
      <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: "var(--color-bg-alt)" }}>
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <Link href="/" className="text-lg font-semibold tracking-tight" style={{ color: "var(--color-primary)" }}>
              Route
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-8 text-center shadow-sm" style={{ border: "1px solid var(--color-border)" }}>
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-5" style={{ backgroundColor: "var(--color-primary-bg)" }}>
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: "var(--color-primary)" }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h1 className="text-2xl font-bold mb-2" style={{ color: "var(--color-primary)" }}>You&apos;re in</h1>
            <p className="text-sm mb-6" style={{ color: "var(--color-muted)" }}>
              Your merchant account is ready. This is your API key — save it somewhere safe.
            </p>

            <div className="rounded-xl p-4 mb-6 text-left" style={{ backgroundColor: "var(--color-bg-alt)", border: "1px solid var(--color-border)" }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-medium uppercase tracking-wider" style={{ color: "var(--color-muted)" }}>
                  API Key
                </span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(apiKey);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="text-[11px] font-medium transition-colors"
                  style={{ color: "var(--color-primary-light)" }}
                >
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <p className="text-sm font-mono break-all select-all" style={{ color: "var(--color-primary)" }}>
                {apiKey}
              </p>
            </div>

            <p className="text-xs mb-6" style={{ color: "var(--color-muted)" }}>
              We don&apos;t store this key in plain text. If you lose it, you&apos;ll need to generate a new one.
            </p>

            <Link
              href="/dashboard"
              className="inline-flex w-full justify-center px-4 py-3 text-white text-sm font-semibold rounded-xl transition-all active:scale-[0.98]"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ backgroundColor: "var(--color-bg-alt)" }}>
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link href="/" className="text-lg font-semibold tracking-tight" style={{ color: "var(--color-primary)" }}>
            Route
          </Link>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm" style={{ border: "1px solid var(--color-border)" }}>
          <h1 className="text-xl font-bold mb-1" style={{ color: "var(--color-primary)" }}>Create your account</h1>
          <p className="text-sm mb-6" style={{ color: "var(--color-muted)" }}>
            Start accepting payments in minutes.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--color-primary)" }}>
                Business name
              </label>
              <input
                type="text"
                required
                value={form.businessName}
                onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                placeholder="Your Business"
                className="w-full px-3 py-2.5 rounded-xl text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 transition-all"
                style={{ border: "1px solid var(--color-border)", color: "var(--color-primary)", backgroundColor: "white" }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--color-primary)" }}>
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@business.com"
                className="w-full px-3 py-2.5 rounded-xl text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 transition-all"
                style={{ border: "1px solid var(--color-border)", color: "var(--color-primary)", backgroundColor: "white" }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--color-primary)" }}>
                Phone number
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+263 77 123 4567"
                className="w-full px-3 py-2.5 rounded-xl text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 transition-all"
                style={{ border: "1px solid var(--color-border)", color: "var(--color-primary)", backgroundColor: "white" }}
              />
            </div>

            <div className="pt-2">
              <p className="text-xs font-medium uppercase tracking-wider mb-3" style={{ color: "var(--color-muted)" }}>
                Payout preferences <span style={{ color: "#c0c0cc" }} className="normal-case tracking-normal">(optional)</span>
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--color-primary)" }}>
                EcoCash number
              </label>
              <input
                type="tel"
                value={form.ecoCashNumber}
                onChange={(e) => setForm({ ...form, ecoCashNumber: e.target.value })}
                placeholder="+263 77 123 4567"
                className="w-full px-3 py-2.5 rounded-xl text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 transition-all"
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
              className="w-full px-4 py-3 text-white text-sm font-semibold rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98] shadow-sm mt-2"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="text-xs text-center mt-5" style={{ color: "var(--color-muted)" }}>
            Already have an account?{" "}
            <Link href="/signin" className="font-medium transition-colors" style={{ color: "var(--color-primary-light)" }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
