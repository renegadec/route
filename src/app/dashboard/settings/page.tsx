"use client";

import { useState, useEffect } from "react";

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const key = localStorage.getItem("route_api_key");
    if (key) setApiKey(key);
  }, []);

  function handleSave() {
    localStorage.setItem("route_api_key", apiKey);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleClear() {
    localStorage.removeItem("route_api_key");
    setApiKey("");
  }

  return (
    <div className="max-w-xl">
      <h1 className="text-xl font-semibold tracking-tight mb-6" style={{ color: "var(--color-primary)" }}>
        Settings
      </h1>

      <div className="bg-white rounded-xl p-6 space-y-5" style={{ border: "1px solid var(--color-border)" }}>
        <div>
          <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-primary)" }}>
            API Key
          </label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="route_..."
            className="w-full px-3 py-2 rounded-lg text-sm font-mono placeholder-zinc-300 focus:outline-none focus:ring-2 transition-shadow"
            style={{ border: "1px solid var(--color-border)", color: "var(--color-primary)" }}
          />
          <p className="mt-1 text-xs" style={{ color: "var(--color-muted)" }}>
            Stored locally in your browser. Never share it.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleSave}
            className="px-4 py-2 text-white rounded-lg text-sm font-medium transition-colors"
            style={{ backgroundColor: "var(--color-primary)" }}
          >
            {saved ? "Saved" : "Save"}
          </button>
          {apiKey && (
            <button
              onClick={handleClear}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              style={{ border: "1px solid var(--color-border)", color: "var(--color-muted)" }}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 mt-6" style={{ border: "1px solid var(--color-border)" }}>
        <h2 className="text-base font-semibold mb-4" style={{ color: "var(--color-primary)" }}>
          API Reference
        </h2>
        <div className="space-y-5 text-sm">
          <ApiDoc
            method="POST"
            path="/api/invoices"
            description="Create an invoice"
            body={`{\n  "amount": 20.00,\n  "description": "Product purchase"\n}`}
          />
          <ApiDoc method="GET" path="/api/invoices" description="List invoices" />
          <ApiDoc method="GET" path="/api/invoices/:id" description="Get invoice status" />
        </div>
      </div>
    </div>
  );
}

function ApiDoc({
  method,
  path,
  description,
  body,
}: {
  method: string;
  path: string;
  description: string;
  body?: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-1">
        <span
          className={`text-xs font-mono font-bold ${
            method === "GET" ? "text-emerald-600" : "text-zinc-800"
          }`}
        >
          {method}
        </span>
        <span className="text-xs font-mono" style={{ color: "var(--color-muted)" }}>{path}</span>
      </div>
      <p className="text-xs mb-2" style={{ color: "var(--color-muted)" }}>{description}</p>
      {body && (
        <pre className="text-xs rounded-lg p-3 overflow-x-auto" style={{ backgroundColor: "var(--color-bg-alt)", border: "1px solid var(--color-border)", color: "var(--color-muted)" }}>
          {body}
        </pre>
      )}
    </div>
  );
}
