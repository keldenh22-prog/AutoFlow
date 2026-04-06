import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const PROBLEMS = [
  {
    icon: "⏱",
    title: "Bay Downtime Costs Money",
    body: "Every hour a lift is empty waiting on a part is revenue lost. Delays from phone tag and back-ordered stock hit small shops hardest.",
  },
  {
    icon: "📋",
    title: "Too Many Tabs, Too Much Guessing",
    body: "Mechanics juggle RockAuto, eBay, AutoZone, and phone calls just to find one part — with no easy way to compare price or delivery speed.",
  },
  {
    icon: "🚚",
    title: "Fast Isn't Always Cheap, Cheap Isn't Always Fast",
    body: "You're flying blind on delivery times. The cheapest option might arrive in two weeks. The fast option might be overpriced.",
  },
];

const STEPS = [
  { step: "01", title: "Enter Your Vehicle", body: "Select year, make, model — or paste a VIN. Takes five seconds." },
  { step: "02", title: "Pick Your Part", body: "Choose from grouped categories or type what you need. No catalog expertise required." },
  { step: "03", title: "Compare & Order", body: "See price vs. delivery time across suppliers side by side. Click through to order direct." },
];

const PERSONAS = [
  { label: "Independent Mechanics", icon: "🔧", desc: "Get back on the lift faster. Stop calling around." },
  { label: "Small Shop Owners", icon: "🏪", desc: "Cut sourcing time, reduce downtime, protect your margin." },
  { label: "Car Enthusiasts", icon: "🚗", desc: "Find the right part for your build without the runaround." },
];

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Header />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        className="flex flex-col items-center text-center px-6 pt-28 pb-24 gap-8"
        style={{ background: "radial-gradient(ellipse at 50% -10%, #1a2a4a 0%, #000000 65%)" }}
      >
        <div className="inline-flex items-center gap-2 bg-white/[0.07] border border-white/[0.12] rounded-full px-4 py-1.5 text-xs text-gray-400 font-medium tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
          Early Access — Free for Independent Shops
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-tight max-w-4xl">
          The fastest way to<br />
          <span style={{
            background: "linear-gradient(135deg, #a8c8f8 0%, #5b9de3 50%, #3d6db8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            source auto parts.
          </span>
        </h1>

        <p className="text-gray-400 text-lg sm:text-xl font-light max-w-2xl leading-relaxed">
          AutoFlow puts every major supplier in one place — compare price vs. delivery time in a single search and order the right part, right now.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mt-2">
          <Link
            href="/search"
            className="bg-accent hover:bg-accent-hover transition-colors text-white font-semibold text-base px-8 py-4 rounded-2xl shadow-lg shadow-accent/20"
          >
            Search Parts Free →
          </Link>
          <a
            href="#how-it-works"
            className="bg-white/[0.07] hover:bg-white/[0.12] transition-colors border border-white/[0.1] text-white font-medium text-base px-8 py-4 rounded-2xl"
          >
            See How It Works
          </a>
        </div>
      </section>

      {/* ── PROBLEM ──────────────────────────────────────────── */}
      <section className="px-6 py-20 max-w-5xl mx-auto w-full">
        <p className="text-xs font-semibold text-accent uppercase tracking-widest text-center mb-4">The Problem</p>
        <h2 className="text-3xl sm:text-4xl font-semibold text-center mb-12 tracking-tight">
          Parts sourcing is broken for small shops.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {PROBLEMS.map((p) => (
            <div
              key={p.title}
              className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-3"
            >
              <span className="text-3xl">{p.icon}</span>
              <h3 className="text-white font-semibold text-lg">{p.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SOLUTION ─────────────────────────────────────────── */}
      <section className="px-6 py-20 border-t border-white/[0.06]"
        style={{ background: "radial-gradient(ellipse at 50% 0%, #0d1f3a 0%, #000000 70%)" }}
      >
        <div className="max-w-3xl mx-auto text-center flex flex-col gap-6">
          <p className="text-xs font-semibold text-accent uppercase tracking-widest">The Solution</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            One search. Every supplier.<br />Price vs. delivery — at a glance.
          </h2>
          <p className="text-gray-400 text-lg font-light leading-relaxed">
            AutoFlow aggregates listings from eBay Motors, RockAuto, AutoZone, and more — normalising price and estimated delivery into a single comparison view. No more tabs. No more phone calls. Just results.
          </p>
          <Link
            href="/search"
            className="self-center bg-accent hover:bg-accent-hover transition-colors text-white font-semibold text-base px-8 py-4 rounded-2xl shadow-lg shadow-accent/20"
          >
            Try It Now — Free
          </Link>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section id="how-it-works" className="px-6 py-20 max-w-5xl mx-auto w-full">
        <p className="text-xs font-semibold text-accent uppercase tracking-widest text-center mb-4">How It Works</p>
        <h2 className="text-3xl sm:text-4xl font-semibold text-center mb-12 tracking-tight">
          Up and running in under a minute.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {STEPS.map((s) => (
            <div key={s.step} className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-3">
              <span className="text-accent font-bold text-sm tracking-widest">{s.step}</span>
              <h3 className="text-white font-semibold text-lg">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHO IT'S FOR ─────────────────────────────────────── */}
      <section className="px-6 py-20 border-t border-white/[0.06]">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold text-accent uppercase tracking-widest text-center mb-4">Built For</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-center mb-12 tracking-tight">
            Anyone who works on cars for a living — or loves it.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {PERSONAS.map((p) => (
              <div key={p.label} className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-3">
                <span className="text-3xl">{p.icon}</span>
                <h3 className="text-white font-semibold text-lg">{p.label}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────── */}
      <section
        className="px-6 py-24 flex flex-col items-center text-center gap-6"
        style={{ background: "radial-gradient(ellipse at 50% 0%, #1a2a4a 0%, #000000 70%)" }}
      >
        <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight max-w-2xl">
          Stop searching.<br />
          <span style={{
            background: "linear-gradient(135deg, #a8c8f8 0%, #5b9de3 50%, #3d6db8 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}>
            Start finding.
          </span>
        </h2>
        <p className="text-gray-400 text-lg font-light max-w-xl">
          Free to use. No account needed. Just enter your vehicle and part — and see results in seconds.
        </p>
        <Link
          href="/search"
          className="bg-accent hover:bg-accent-hover transition-colors text-white font-semibold text-lg px-10 py-4 rounded-2xl shadow-lg shadow-accent/20"
        >
          Search Parts Free →
        </Link>
      </section>

      <Footer />
    </div>
  );
}
