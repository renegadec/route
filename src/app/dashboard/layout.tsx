import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zinc-50">
      <nav className="bg-white border-b border-zinc-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link
              href="/dashboard"
              className="text-lg font-semibold tracking-tight"
            >
              Route
            </Link>
            <div className="hidden sm:flex gap-6">
              <NavLink href="/dashboard">Dashboard</NavLink>
              <NavLink href="/dashboard/invoices">Invoices</NavLink>
              <NavLink href="/dashboard/settings">Settings</NavLink>
            </div>
          </div>
          <Link href="/" className="text-sm text-zinc-400 hover:text-zinc-600 transition-colors">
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
      className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
    >
      {children}
    </Link>
  );
}
