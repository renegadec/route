import Link from "next/link";

export default function HomePage() {
  return (
    <div className="font-sans">
      {/* ─────── NAV ─────── */}
      <nav className="sticky top-0 z-20 border-b border-zinc-100 bg-white/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight text-zinc-900">
            Route
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              Dashboard
            </Link>
            <Link
              href="/signin"
              className="text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="text-sm font-semibold px-5 py-2.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-all active:scale-[0.97] shadow-sm"
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* ─────── HERO ─────── */}
      <section className="relative bg-white overflow-hidden">
        {/* Subtle background accent */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <div
            className="absolute top-[-30%] right-[-10%] w-[55%] h-[70%] rounded-full opacity-[0.04]"
            style={{
              background:
                "radial-gradient(ellipse, rgba(5,150,105,1) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-28">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left */}
            <div className="lg:col-span-6 max-w-xl">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-none text-zinc-900">
                Building a business{" "}
                <span className="text-zinc-400">is hard.</span>
                <br />
                Getting paid{" "}
                <span className="text-emerald-600">shouldn't be.</span>
              </h1>

              <p className="mt-6 text-base md:text-lg text-zinc-500 leading-relaxed max-w-[50ch]">
                Route helps African businesses accept payments from anyone, anywhere.
                Settle in EcoCash, bank transfer, or USD — however works for you.
                You focus on your business. We make sure you get paid.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/signup"
                  className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white text-sm font-semibold rounded-xl hover:bg-emerald-700 transition-all active:scale-[0.97] shadow-lg shadow-emerald-600/15"
                >
                  Get started for free
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center px-5 py-3 border border-zinc-200 text-zinc-600 text-sm font-medium rounded-xl hover:bg-zinc-50 transition-colors"
                >
                  How it works
                </a>
              </div>
            </div>

            {/* Right — visual */}
            <div className="lg:col-span-5 lg:col-start-8 max-lg:mt-12">
              <div className="bg-zinc-50 rounded-2xl border border-zinc-200 p-6 space-y-4 shadow-sm">
                <div className="bg-white rounded-xl border border-zinc-100 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-medium text-zinc-400 uppercase tracking-[0.15em]">
                      Payment
                    </span>
                    <span className="text-[11px] font-medium text-amber-500 uppercase tracking-[0.1em]">
                      Processing
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-bold text-zinc-900 tracking-tight">$20.00</span>
                    <span className="text-[11px] text-zinc-400 font-mono">Invoice #0042</span>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-zinc-100 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-medium text-zinc-400 uppercase tracking-[0.15em]">
                      Payment
                    </span>
                    <span className="text-[11px] font-medium text-emerald-600 uppercase tracking-[0.1em]">
                      Confirmed
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-2xl font-bold text-zinc-900 tracking-tight">$150.00</span>
                    <span className="text-[11px] text-zinc-400 font-mono">Invoice #0039</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-xs text-zinc-400">All systems operational</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────── LOGO WALL ─────── */}
      <section className="bg-zinc-50 border-y border-zinc-100">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <p className="text-[11px] text-zinc-400 text-center uppercase tracking-[0.18em] font-medium mb-6">
            Trusted by African businesses
          </p>
          <div className="flex flex-wrap justify-center gap-x-14 gap-y-4 items-center text-zinc-400">
            <span className="text-sm font-semibold">Shoppy</span>
            <span className="text-sm font-semibold">Africoiner</span>
            <span className="text-sm font-semibold">Jepnik</span>
            <span className="text-sm font-semibold">Innovex</span>
          </div>
        </div>
      </section>

      {/* ─────── HOW IT WORKS ─────── */}
      <section id="how-it-works" className="bg-white border-b border-zinc-100">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="max-w-xl mb-16">
            <p className="text-emerald-600 text-sm font-semibold mb-3 tracking-wide">
              How it works
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 leading-tight">
              Getting paid is as simple as<br />
              <span className="text-emerald-600">sending a payment link.</span>
            </h2>
            <p className="mt-4 text-zinc-500 leading-relaxed text-base max-w-lg">
              No complicated setup. No month-long integrations. Create an invoice,
              share the link, get paid.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <StepCard
              number="01"
              title="Create an invoice"
              description="Tell us how much you need to collect. We give you a payment link to send to your customer."
              gradient="from-emerald-500 to-emerald-600"
            />
            <StepCard
              number="02"
              title="Customer pays"
              description="Your customer opens the link and pays. No account needed — they just tap and it's done."
              gradient="from-emerald-400 to-teal-500"
            />
            <StepCard
              number="03"
              title="Get settled"
              description="Choose how you get paid — EcoCash, bank transfer, or USD. We handle the rest."
              gradient="from-teal-500 to-emerald-600"
            />
          </div>
        </div>
      </section>

      {/* ─────── FEATURES ─────── */}
      <section className="bg-zinc-50 border-b border-zinc-100">
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="max-w-xl mb-16">
            <p className="text-emerald-600 text-sm font-semibold mb-3 tracking-wide">
              Why Route
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 leading-tight">
              You focus on your business.<br />
              We handle the payments.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            <FeatureCard
              title="Mobile money payouts"
              description="Settle directly to EcoCash. No bank account needed — just a phone number."
            />
            <FeatureCard
              title="Diaspora payments"
              description="Your customers abroad can pay you without expensive wire fees or delays."
            />
            <FeatureCard
              title="No chargebacks"
              description="Once a payment settles, it's yours. No disputes, no clawbacks, no stress."
            />
            <FeatureCard
              title="2% flat fee"
              description="2% per transaction. No monthly minimums, no hidden costs, no integration fees."
            />
            <FeatureCard
              title="Developer API"
              description="REST API with your own key. Create invoices, check status, build custom flows."
            />
            <FeatureCard
              title="SI 99 compliant"
              description="Built for Zimbabwe's VASP regulatory framework. Full KYC/AML onboarding."
            />
          </div>
        </div>
      </section>

      {/* ─────── CTA ─────── */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <div className="max-w-lg mx-auto">
            <h2 className="text-4xl font-bold tracking-tight text-zinc-900 mb-4">
              Ready to get paid?
            </h2>
            <p className="text-zinc-500 mb-8 text-base">
              Your first merchant account is free. No bank account required.
              Just a phone number and something to sell.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center px-7 py-3.5 bg-emerald-600 text-white text-sm font-semibold rounded-xl hover:bg-emerald-700 transition-all active:scale-[0.97] shadow-lg"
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
            Route — Payments for African businesses.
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

function StepCard({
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
    <div className="bg-white rounded-xl border border-zinc-200 p-6 hover:shadow-sm transition-all">
      <div
        className={`inline-flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br ${gradient} text-white text-sm font-bold mb-4 shadow-sm`}
      >
        {number}
      </div>
      <h3 className="font-semibold text-zinc-900 mb-1.5">{title}</h3>
      <p className="text-sm text-zinc-500 leading-relaxed">{description}</p>
    </div>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-zinc-200 p-6 hover:border-zinc-200 hover:shadow-sm transition-all">
      <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 mb-4">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h3 className="font-semibold text-zinc-900 mb-1.5">{title}</h3>
      <p className="text-sm text-zinc-500 leading-relaxed">{description}</p>
    </div>
  );
}
