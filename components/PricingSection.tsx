"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import GlitchButton from "./GlitchButton";

// ── Update SLOTS_TAKEN as purchases come in ──────────────────────────────
const SLOTS_TOTAL = 200;
const SLOTS_TAKEN = 143; // update this number as people buy
// ────────────────────────────────────────────────────────────────────────

const FOUNDING_PRICE = 49;
const FULL_PRICE = 79;
const SLOTS_LEFT = SLOTS_TOTAL - SLOTS_TAKEN;
const IS_SOLD_OUT = SLOTS_TAKEN >= SLOTS_TOTAL;
const FILL_PCT = Math.min((SLOTS_TAKEN / SLOTS_TOTAL) * 100, 100);

const LIFETIME_FEATURES = [
  "Voice-controlled desktop AI",
  "AI agents for real workflows",
  "Desktop automation tools",
  "Persistent memory system",
  "Local-first execution",
  "Free updates, forever",
];

const CREDITS_FEATURES = [
  "Advanced reasoning models",
  "Web research & summaries",
  "Heavy AI workflows",
  "Multi-step automation",
];

function Check({ color }: { color: string }) {
  return (
    <span
      className="w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5"
      style={{ background: `${color}15`, border: `1px solid ${color}30` }}
    >
      <svg width="8" height="7" viewBox="0 0 8 7" fill="none">
        <path d="M1 3.5l2 2 4-4" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function SlotsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className="mb-8">
      {/* Labels */}
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-xs font-mono" style={{color:"var(--text-primary)"}}>
          <span className="font-semibold" style={{color:"var(--text-secondary)"}}>{SLOTS_TAKEN}</span> of {SLOTS_TOTAL} founding slots claimed
        </span>
        {!IS_SOLD_OUT && (
          <span className="text-xs font-mono text-amber-400/80">
            {SLOTS_LEFT} remaining
          </span>
        )}
      </div>

      {/* Track */}
      <div
        className="relative h-1.5 w-full rounded-full overflow-hidden"
        style={{ background: "var(--border-subtle)" }}
      >
        {/* Fill */}
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full"
          style={{
            background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
            boxShadow: "0 0 8px rgba(79,156,249,0.5)",
          }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${FILL_PCT}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        />
      </div>

      {/* Subtext */}
      <p className="text-xs font-mono mt-2" style={{color:"var(--text-primary)"}}>
        {IS_SOLD_OUT
          ? `All ${SLOTS_TOTAL} founding slots claimed. Price is now $${FULL_PRICE}.`
          : `Price rises to $${FULL_PRICE} once all ${SLOTS_TOTAL} slots are filled.`}
      </p>
    </div>
  );
}

export default function PricingSection() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const currentPrice = IS_SOLD_OUT ? FULL_PRICE : FOUNDING_PRICE;

  return (
    <section id="pricing" className="relative py-32 px-6 overflow-hidden">
      <div
        className="absolute inset-0 dark-glow"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(15,25,80,0.35) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-blue-400 tracking-widest uppercase mb-4">Pricing</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight  mb-4" style={{color:"var(--text-primary)"}}>
            Simple pricing.
          </h2>
          <p className="text-lg max-w-md mx-auto" style={{color:"var(--text-secondary)"}}>
            Own AstraOS forever. Pay only for optional AI intelligence.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-5 items-start">

          {/* ── Primary: Lifetime ── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            whileHover={{ scale: 1.01, boxShadow: "0 0 80px rgba(79,156,249,0.1)" }}
            className="relative rounded-2xl p-7 sm:p-8 overflow-hidden"
            style={{
              background: "var(--bg-card)",
              border: "1px solid rgba(79,156,249,0.2)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              boxShadow: "0 0 40px rgba(79,156,249,0.06), 0 40px 80px rgba(0,0,0,0.4)",
            }}
          >
            {/* Top edge glow */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(79,156,249,0.4), transparent)" }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(79,156,249,0.05) 0%, transparent 70%)" }}
            />

            {/* Badges */}
            <div className="flex items-center justify-between mb-7">
              {IS_SOLD_OUT ? (
                <span
                  className="text-xs font-mono px-3 py-1 rounded-full text-white/50"
                  style={{ background: "var(--border-subtle)", border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  Full Price
                </span>
              ) : (
                <span
                  className="text-xs font-mono px-3 py-1 rounded-full text-amber-300"
                  style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)" }}
                >
                  ⚡ Founding Access
                </span>
              )}
              <span className="text-xs font-mono" style={{color:"var(--text-primary)"}}>One-time payment</span>
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold  mb-1" style={{color:"var(--text-primary)"}}>AstraOS Lifetime</h3>
            <p className="text-sm mb-6" style={{color:"var(--text-secondary)"}}>Get full access to your AI operating system.</p>

            {/* Price */}
            <div className="flex items-end gap-3 mb-6">
              <span className="text-5xl font-bold  tracking-tight" style={{color:"var(--text-primary)"}}>
                ${currentPrice}
              </span>
              {!IS_SOLD_OUT && (
                <span
                  className="text-xl font-semibold mb-1.5 line-through"
                  style={{ color: "var(--text-faint)" }}
                >
                  ${FULL_PRICE}
                </span>
              )}
              <span className="text-sm mb-2 font-mono" style={{color:"var(--text-secondary)"}}>one-time</span>
            </div>

            {/* Slots progress bar */}
            <SlotsBar />

            {/* Features */}
            <ul className="space-y-3 mb-7">
              {LIFETIME_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <Check color="#4f9cf9" />
                  <span className="text-sm" style={{color:"var(--text-secondary)"}}>{f}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <GlitchButton
              onClick={() => scrollTo("waitlist")}
              variant="outline"
              size="md"
              arrow
              className="w-full justify-between"
            >
              {IS_SOLD_OUT ? "Get Lifetime Access" : `Get Founding Access — $${FOUNDING_PRICE}`}
            </GlitchButton>

            <p className="text-center text-xs font-mono mt-4" style={{color:"var(--text-primary)"}}>
              No subscription required.
            </p>
          </motion.div>

          {/* ── Secondary: Credits ── */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.22 }}
            whileHover={{ scale: 1.01 }}
            className="relative rounded-2xl p-7 overflow-hidden"
            style={{
              background: "var(--bg-card-alt)",
              border: "1px solid rgba(255,255,255,0.07)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
            }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.25), transparent)" }}
            />

            <div className="mb-6">
              <span className="text-xs font-mono text-violet-400/70 tracking-widest uppercase">
                Optional add-on
              </span>
            </div>

            <h3 className="text-lg font-semibold mb-1" style={{color:"var(--text-primary)"}}>Astra Intelligence Credits</h3>
            <p className="text-sm mb-6" style={{color:"var(--text-secondary)"}}>
              Optional cloud-powered intelligence for advanced tasks.
            </p>

            <div className="flex items-end gap-2 mb-7">
              <span className="text-sm font-mono mb-1.5" style={{color:"var(--text-secondary)"}}>from</span>
              <span className="text-5xl font-bold tracking-tight" style={{color:"var(--text-primary)"}}>$5</span>
            </div>

            <ul className="space-y-3 mb-7">
              {CREDITS_FEATURES.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <Check color="#8b5cf6" />
                  <span className="text-sm" style={{color:"var(--text-secondary)"}}>{f}</span>
                </li>
              ))}
            </ul>

            <GlitchButton
              onClick={() => scrollTo("waitlist")}
              variant="ghost"
              size="md"
              arrow
              className="w-full justify-between"
            >
              Buy Credits
            </GlitchButton>
          </motion.div>

        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-xs font-mono mt-10" style={{color:"var(--text-primary)"}}
        >
          AstraOS runs locally by default. Cloud intelligence is entirely optional.
        </motion.p>

      </div>
    </section>
  );
}
