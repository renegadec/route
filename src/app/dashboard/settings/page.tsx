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
      <h1 className="text-xl font-semibold tracking-tight text-zinc-900 mb-6">
        Settings
      </h1>

      <div className="bg-white rounded-xl border border-zinc-100 p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-zinc-700 mb-2">
            API Key
          </label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="route_..."
            className="w-full px-3 py-2 border border-zinc-200 rounded-lg text-sm font-mono placeholder-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-shadow"
          />
          <p className="mt-1 text-xs text-zinc-400">
            Stored locally in your browser. Never share it.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-zinc-900 text-white rounded-lg text-sm font-medium hover:bg-zinc-800 transition-colors"
          >
            {saved ? "Saved" : "Save"}
          </button>
          {apiKey && (
            <button
              onClick={handleClear}
              className="px-4 py-2 border border-zinc-200 text-zinc-600 rounded-lg text-sm font-medium hover:bg-zinc-50 transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-zinc-100 p-6 mt-6">
        <h2 className="text-base font-semibold text-zinc-900 mb-4">
          API Reference
        </h2>
        <div className="space-y-5 text-sm">
          <ApiDoc
            method="POST"
            path="/api/invoices"
            description="Create an invoice"
            body={`{\n  "amount": 20.00,\n  "description": "Product purchase"\n}`}
          />
          <ApiDoc
            method="GET"
            path="/api/invoices"
            description="List invoices"
          />
          <ApiDoc
            method="GET"
            path="/api/invoices/:id"
            description="Get invoice status"
          />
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
            method === "GET" ? "text-emerald-600" : "text-zinc-900"
          }`}
        >
          {method}
        </span>
        <span className="text-xs font-mono text-zinc-500">{path}</span>
      </div>
      <p className="text-xs text-zinc-400 mb-2">{description}</p>
      {body && (
        <pre className="text-xs bg-zinc-50 border border-zinc-100 rounded-lg p-3 overflow-x-auto text-zinc-600">
          {body}
        </pre>
      )}
    </div>
  );
}
