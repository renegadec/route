import Link from "next/link";

export default function HomePage() {
  return (
    <div className="font-sans">
      {/* ─────── NAV ─────── */}
      <nav className="relative z-20 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight text-white">
            Route
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/signin"
              className="text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="text-sm font-semibold px-4 py-2 bg-emerald-500 text-zinc-950 rounded-lg hover:bg-emerald-400 transition-all active:scale-[0.97]"
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* ─────── HERO ─────── */}
      <section className="relative bg-zinc-950 text-white overflow-hidden">
        {/* Ambient glow layers — Stripe-inspired depth */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <div
            className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-[0.08]"
            style={{
              background:
                "radial-gradient(ellipse, rgba(5,150,105,0.6) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-[0.06]"
            style={{
              background:
                "radial-gradient(ellipse, rgba(52,211,153,0.5) 0%, transparent 70%)",
            }}
          />
          {/* Subtle grid — Stripe's signature */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-32">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left — copy */}
            <div className="lg:col-span-6 max-w-xl">
              {/* Pill badge — Mercury-inspired */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-800/50 bg-emerald-950/30 text-xs text-emerald-300 mb-6 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live on Polygon · Gas sponsored
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-none">
                Crypto payments
                <br />
                <span className="text-emerald-400">for Zimbabwe.</span>
              </h1>

              <p className="mt-6 text-base md:text-lg text-zinc-400 leading-relaxed max-w-[45ch]">
                Accept USDT from anyone, anywhere. Route settles you in EcoCash,
                bank transfer, or USDT wallet. Built for Zimbabwean businesses
                — not Silicon Valley.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/signup"
                  className="inline-flex items-center px-6 py-3 bg-emerald-500 text-zinc-950 text-sm font-semibold rounded-xl hover:bg-emerald-400 transition-all active:scale-[0.97] shadow-lg shadow-emerald-500/10"
                >
                  Start accepting payments
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center px-5 py-3 border border-zinc-700 text-zinc-300 text-sm font-medium rounded-xl hover:bg-zinc-800 transition-colors"
                >
                  How it works
                </a>
              </div>
            </div>

            {/* Right — visual card stack (Paystack/Mercury-inspired) */}
            <div className="lg:col-span-5 lg:col-start-8 max-lg:mt-12">
              <div className="relative">
                {/* Glowing backdrop */}
                <div className="absolute inset-0 bg-emerald-500/5 rounded-3xl blur-2xl" />

                <div className="relative bg-zinc-900/80 backdrop-blur-sm rounded-2xl border border-zinc-800 p-6 space-y-4 shadow-2xl">
                  {/* Invoice 1 — pending */}
                  <div className="bg-zinc-950/80 rounded-xl border border-zinc-800 p-4 hover:border-zinc-700 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-[0.15em]">
                        Invoice
                      </span>
                      <span className="text-[11px] font-medium text-amber-400 uppercase tracking-[0.1em]">
                        Pending
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-2xl font-bold text-white tracking-tight">$20.00</span>
                      <span className="text-[11px] text-zinc-500 font-mono">USDT</span>
                    </div>
                  </div>

                  {/* Invoice 2 — confirmed */}
                  <div className="bg-zinc-950/80 rounded-xl border border-zinc-800 p-4 hover:border-zinc-700 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-medium text-zinc-500 uppercase tracking-[0.15em]">
                        Invoice
                      </span>
                      <span className="text-[11px] font-medium text-emerald-400 uppercase tracking-[0.1em]">
                        Confirmed
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-2xl font-bold text-white tracking-tight">$150.00</span>
                      <span className="text-[11px] text-zinc-500 font-mono">USDT</span>
                    </div>
                  </div>

                  {/* Status line */}
                  <div className="flex items-center gap-2 pt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span className="text-xs text-zinc-500">All systems operational</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────── CUSTOMER LOGO WALL (Stripe-inspired) ─────── */}
      <section className="bg-zinc-950 border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <p className="text-[11px] text-zinc-600 text-center uppercase tracking-[0.18em] font-medium mb-6">
            Trusted by businesses across Zimbabwe
          </p>
          <div className="flex flex-wrap justify-center gap-x-14 gap-y-4 items-center">
            <span className="text-sm font-semibold text-zinc-500 hover:text-zinc-300 transition-colors">Shoppy</span>
            <span className="text-sm font-semibold text-zinc-500 hover:text-zinc-300 transition-colors">Africoiner</span>
            <span className="text-sm font-semibold text-zinc-500 hover:text-zinc-300 transition-colors">Jepnik</span>
            <span className="text-sm font-semibold text-zinc-500 hover:text-zinc-300 transition-colors">Innovex</span>
          </div>
        </div>
      </section>

      {/* ─────── HOW IT WORKS (refined alternating, Paystack-ish warmth) ─────── */}
      <section id="how-it-works" className="bg-white border-b border-zinc-100">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="max-w-xl mb-16">
            <p className="text-emerald-600 text-sm font-semibold mb-3 tracking-wide">
              How it works
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 leading-tight">
              Three steps to<br />
              <span className="text-emerald-600">get paid in crypto.</span>
            </h2>
            <p className="mt-4 text-zinc-500 leading-relaxed text-base max-w-lg">
              No complicated setup, no bank account required. Just create an invoice
              and share a link.
            </p>
          </div>

          <div className="space-y-4">
            <StepRow
              number="01"
              title="Create an invoice"
              description="Send your customer a payment link. Amount in USD, settled in USDT on Polygon. We sponsor the gas — they pay nothing extra."
              gradient="from-emerald-500 to-emerald-600"
            />
            <StepRow
              number="02"
              title="Customer pays with one tap"
              description="Your customer connects their wallet and signs. No chargebacks, no reversals, no waiting three days for bank clearance."
              gradient="from-emerald-400 to-teal-500"
            />
            <StepRow
              number="03"
              title="Get settled your way"
              description="Choose EcoCash, bank transfer, or USDT wallet. Soon: automated daily payouts so you never have to think about it."
              gradient="from-teal-500 to-emerald-600"
            />
          </div>
        </div>
      </section>

      {/* ─────── PRODUCT CARDS (Plaid-inspired catalog) ─────── */}
      <section className="bg-zinc-50 border-b border-zinc-100">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="max-w-xl mb-16">
            <p className="text-emerald-600 text-sm font-semibold mb-3 tracking-wide">
              What you get
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 leading-tight">
              Everything you need.<br />
              Nothing you don&apos;t.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            <ProductCard
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              }
              title="Accept USDT"
              description="Accept USDT on Polygon with zero gas cost to your customers. Works with any EVM wallet."
            />
            <ProductCard
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M3 10v11M21 10v11" />
                </svg>
              }
              title="Payouts"
              description="Settle to EcoCash, bank transfer, or USDT wallet. Manual for now, automated payouts coming soon."
            />
            <ProductCard
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              }
              title="No chargebacks"
              description="Blockchain payments settle instantly and irreversibly. No disputes, no clawbacks, no stress."
            />
            <ProductCard
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="2% flat fee"
              description="2% per transaction. No monthly minimums, no hidden costs, no integration fees."
            />
            <ProductCard
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="Global reach"
              description="Accept payments from the diaspora and international clients without expensive wire fees or delays."
            />
            <ProductCard
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              }
              title="Developer API"
              description="REST API with your own API key. Create invoices, check status, and build custom integrations."
            />
          </div>
        </div>
      </section>

      {/* ─────── WHY ROUTE (2-col contrast) ─────── */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-emerald-400 text-sm font-semibold mb-3 tracking-wide">
                Why Route
              </p>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                Built for the way<br />
                Zimbabwe does business.
              </h2>
              <p className="mt-4 text-zinc-400 leading-relaxed">
                Every feature is designed around how Zimbabwean businesses actually
                operate — mobile money, diaspora payments, and the need for speed.
              </p>
            </div>

            <div className="space-y-5">
              {[
                {
                  title: "Mobile money payouts",
                  desc: "Settle directly to EcoCash. No bank account needed — just a phone number.",
                },
                {
                  title: "Diaspora-ready",
                  desc: "Your customers abroad pay in USDT. You receive value in Zimbabwe, in your preferred form.",
                },
                {
                  title: "SI 99 compliant",
                  desc: "Built for Zimbabwe's VASP regulatory framework. Full KYC/AML onboarding.",
                },
                {
                  title: "Low fees, high speed",
                  desc: "2% per transaction, settlement in seconds. No more waiting for 3-day bank clears.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-zinc-900/50 transition-colors"
                >
                  <div className="w-5 h-5 shrink-0 rounded-full bg-emerald-500/10 flex items-center justify-center mt-0.5">
                    <svg className="w-3 h-3 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white mb-0.5">{item.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────── CTA ─────── */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <div className="max-w-lg mx-auto">
            <h2 className="text-4xl font-bold tracking-tight text-zinc-900 mb-4">
              Start accepting payments
            </h2>
            <p className="text-zinc-500 mb-8 text-base">
              Your first merchant account is free. No bank account required.
              Just a phone number and something to sell.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center px-7 py-3.5 bg-zinc-900 text-white text-sm font-semibold rounded-xl hover:bg-zinc-800 transition-all active:scale-[0.97] shadow-lg"
            >
              Create your account
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ─────── FOOTER ─────── */}
      <footer className="border-t border-zinc-100 bg-zinc-50 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-sm text-zinc-400">
            Route — Payment gateway for the next billion.
          </span>
          <div className="flex items-center gap-6">
            <Link href="/signup" className="text-xs text-zinc-400 hover:text-zinc-600 transition-colors">
              Get started
            </Link>
            <Link href="/dashboard" className="text-xs text-zinc-400 hover:text-zinc-600 transition-colors">
              Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StepRow({
  number,
  title,
  description,
  gradient,
}: {
  number: string;
  title: string;
  description: string;
  gradient: string;
}) {
  return (
    <div className="group flex items-start gap-6 p-5 -mx-5 rounded-xl hover:bg-zinc-50 transition-colors">
      <div
        className={`flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} text-white text-sm font-bold shrink-0 shadow-sm`}
      >
        {number}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-zinc-900 mb-1">{title}</h3>
        <p className="text-sm text-zinc-500 leading-relaxed max-w-[55ch]">
          {description}
        </p>
      </div>
    </div>
  );
}

function ProductCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-zinc-200 p-6 hover:border-zinc-200 hover:shadow-sm transition-all">
      <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 mb-4">
        {icon}
      </div>
      <h3 className="font-semibold text-zinc-900 mb-1.5">{title}</h3>
      <p className="text-sm text-zinc-500 leading-relaxed">{description}</p>
    </div>
  );
}
