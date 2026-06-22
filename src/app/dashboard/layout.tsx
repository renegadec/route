import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--color-bg-alt)" }}>
      <nav className="bg-white sticky top-0 z-10" style={{ borderBottom: "1px solid var(--color-border)" }}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link
              href="/dashboard"
              className="text-lg font-semibold tracking-tight"
              style={{ color: "var(--color-primary)" }}
            >
              Route
            </Link>
            <div className="hidden sm:flex gap-6">
              <NavLink href="/dashboard">Dashboard</NavLink>
              <NavLink href="/dashboard/invoices">Invoices</NavLink>
              <NavLink href="/dashboard/settings">Settings</NavLink>
            </div>
          </div>
          <Link href="/" className="text-sm transition-colors" style={{ color: "var(--color-muted)" }}>
            Site
          </Link>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-6 py-8">{children}</main>
    </div>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-sm font-medium transition-colors"
      style={{ color: "var(--color-muted)" }}
    >
      {children}
    </Link>
  );
}
