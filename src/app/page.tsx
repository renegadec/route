import Link from "next/link";

export default function HomePage() {
  return (
    <div className="font-sans">
      {/* ─────── NAV ─────── */}
      <nav className="sticky top-0 z-20 border-b border-[var(--color-border)] bg-white/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight" style={{ color: "var(--color-primary)" }}>
            Route
          </Link>
          <div className="flex items-center gap-6">
            <Link
              href="/signin"
              className="text-sm font-medium" style={{ color: "var(--color-muted)" }}
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="text-sm font-semibold px-5 py-2.5 rounded-lg transition-all active:scale-[0.97] shadow-sm text-white"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              Open account
            </Link>
          </div>
        </div>
      </nav>

      {/* ─────── HERO (full viewport) ─────── */}
      <section className="relative bg-white overflow-hidden min-h-screen">
        {/* Ambient depth layers */}
        <div className="absolute inset-0 pointer-events-none select-none">
          {/* Primary glow */}
          <div
            className="absolute top-[-20%] left-[-5%] w-[50%] h-[60%] rounded-full opacity-[0.05]"
            style={{
              background:
                "radial-gradient(ellipse, rgba(27,27,58,0.8) 0%, transparent 70%)",
            }}
          />
          {/* Accent glow */}
          <div
            className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[50%] rounded-full opacity-[0.04]"
            style={{
              background:
                "radial-gradient(ellipse, rgba(200,145,62,0.6) 0%, transparent 70%)",
            }}
          />
          {/* Subtle grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(27,27,58,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(27,27,58,0.1) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-20 pb-10">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 max-w-xl">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight" style={{ color: "var(--color-primary)" }}>
                Run your business.{" "}
                <span style={{ color: "var(--color-accent)" }}>We'll handle
                the payments.</span>
              </h1>

              <p className="mt-4 text-sm md:text-base leading-relaxed" style={{ color: "var(--color-muted)" }}>
                Accept payments from anyone, anywhere. Settle however works for you.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/signup"
                  className="inline-flex items-center px-5 py-2.5 text-white text-sm font-semibold rounded-xl transition-all active:scale-[0.97] shadow-lg"
                  style={{ backgroundColor: "var(--color-primary)" }}
                >
                  Get started for free
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center px-4 py-2.5 text-sm font-medium rounded-xl transition-colors"
                  style={{ border: "1px solid var(--color-border)", color: "var(--color-muted)" }}
                >
                  How it works
                </a>
              </div>
            </div>

            {/* Right — visual */}
            <div className="lg:col-span-4 lg:col-start-9 max-lg:mt-10">
              <div className="rounded-xl p-4 space-y-3 shadow-sm" style={{ backgroundColor: "var(--color-bg-alt)", border: "1px solid var(--color-border)" }}>
                <div className="bg-white rounded-lg p-3" style={{ border: "1px solid var(--color-border)" }}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-medium uppercase tracking-[0.15em]" style={{ color: "var(--color-muted)" }}>
                      Payment
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.1em]" style={{ color: "var(--color-accent)" }}>
                      Processing
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-xl font-bold tracking-tight" style={{ color: "var(--color-primary)" }}>$20.00</span>
                    <span className="text-[10px] font-mono" style={{ color: "var(--color-muted)" }}>Inv #0042</span>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-3" style={{ border: "1px solid var(--color-border)" }}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-medium uppercase tracking-[0.15em]" style={{ color: "var(--color-muted)" }}>
                      Payment
                    </span>
                    <span className="text-[10px] font-medium uppercase tracking-[0.1em]" style={{ color: "var(--color-primary)" }}>
                      Confirmed
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-xl font-bold tracking-tight" style={{ color: "var(--color-primary)" }}>$150.00</span>
                    <span className="text-[10px] font-mono" style={{ color: "var(--color-muted)" }}>Inv #0039</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 pt-1">
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "var(--color-primary)" }} />
                  <span className="text-[11px]" style={{ color: "var(--color-muted)" }}>All systems operational</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce" style={{ color: "var(--color-muted)" }}>
          <span className="text-[10px] font-medium uppercase tracking-[0.2em]">Scroll</span>
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* ─────── LOGO WALL ─────── */}
      <section className="border-y" style={{ backgroundColor: "var(--color-bg-alt)", borderColor: "var(--color-border)" }}>
        <div className="max-w-6xl mx-auto px-6 py-12">
          <p className="text-[11px] text-center uppercase tracking-[0.18em] font-medium mb-6" style={{ color: "var(--color-muted)" }}>
            Trusted by African businesses
          </p>
          <div className="flex flex-wrap justify-center gap-x-14 gap-y-4 items-center" style={{ color: "var(--color-muted)" }}>
            <span className="text-sm font-semibold">Shoppy</span>
            <span className="text-sm font-semibold">Africoiner</span>
            <span className="text-sm font-semibold">Jepnik</span>
            <span className="text-sm font-semibold">Innovex</span>
          </div>
        </div>
      </section>

      {/* ─────── HOW IT WORKS ─────── */}
      <section id="how-it-works" className="bg-white border-b" style={{ borderColor: "var(--color-border)" }}>
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-semibold mb-3 tracking-wide" style={{ color: "var(--color-primary-light)" }}>
              How it works
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight" style={{ color: "var(--color-primary)" }}>
              Getting paid is as simple as<br />
              <span style={{ color: "var(--color-primary-light)" }}>sending a payment link.</span>
            </h2>
            <p className="mt-4 leading-relaxed text-base max-w-lg" style={{ color: "var(--color-muted)" }}>
              No complicated setup. No month-long integrations. Create an invoice,
              share the link, get paid.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <StepCard
              number="01"
              title="Create an invoice"
              description="Tell us how much you need to collect. We give you a payment link to send to your customer."
            />
            <StepCard
              number="02"
              title="Customer pays"
              description="Your customer opens the link and pays. No account needed — they just tap and it's done."
            />
            <StepCard
              number="03"
              title="Get settled"
              description="Choose how you get paid — EcoCash, bank transfer, or USD. We handle the rest."
            />
          </div>
        </div>
      </section>

      {/* ─────── FEATURES ─────── */}
      <section style={{ backgroundColor: "var(--color-bg-alt)", borderBottom: "1px solid var(--color-border)" }}>
        <div className="max-w-6xl mx-auto px-6 py-24">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-semibold mb-3 tracking-wide" style={{ color: "var(--color-primary-light)" }}>
              Why Route
            </p>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight" style={{ color: "var(--color-primary)" }}>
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
            <h2 className="text-4xl font-bold tracking-tight mb-4" style={{ color: "var(--color-primary)" }}>
              Ready to get paid?
            </h2>
            <p className="mb-8 text-base" style={{ color: "var(--color-muted)" }}>
              Your first merchant account is free. No bank account required.
            </p>
            <Link
              href="/signup"
              className="inline-flex items-center px-7 py-3.5 text-white text-sm font-semibold rounded-xl transition-all active:scale-[0.97] shadow-lg"
              style={{ backgroundColor: "var(--color-primary)" }}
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
      <footer className="border-t py-10" style={{ borderColor: "var(--color-border)", backgroundColor: "var(--color-bg-alt)" }}>
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-sm" style={{ color: "var(--color-muted)" }}>
            Route — Payments for African businesses.
          </span>
          <div className="flex items-center gap-6">
            <Link href="/signup" className="text-xs transition-colors" style={{ color: "var(--color-muted)" }}>
              Get started
            </Link>
            <Link href="/dashboard" className="text-xs transition-colors" style={{ color: "var(--color-muted)" }}>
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
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-xl p-6 hover:shadow-sm transition-all" style={{ border: "1px solid var(--color-border)" }}>
      <div
        className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-white text-sm font-bold mb-4 shadow-sm"
        style={{ backgroundColor: "var(--color-primary)" }}
      >
        {number}
      </div>
      <h3 className="font-semibold mb-1.5" style={{ color: "var(--color-primary)" }}>{title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>{description}</p>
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
    <div className="bg-white rounded-xl p-6 hover:shadow-sm transition-all" style={{ border: "1px solid var(--color-border)" }}>
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
        style={{ backgroundColor: "var(--color-primary-bg)" }}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: "var(--color-primary)" }}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h3 className="font-semibold mb-1.5" style={{ color: "var(--color-primary)" }}>{title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>{description}</p>
    </div>
  );
}
