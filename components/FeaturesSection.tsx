"use client";

import { motion } from "framer-motion";

const FEATURES = [
  {
    label: "Voice Control",
    headline: "Speak naturally.\nAstraOS executes instantly.",
    description:
      "No commands to memorize. No syntax to learn. Just tell AstraOS what you need in plain language and watch it work.",
    bullets: [
      "Understands full sentences and context",
      "Wake word or custom keyboard shortcut",
      "Responds in under 300ms",
    ],
    accentColor: "#4f9cf9",
    glowColor: "rgba(79,156,249,0.15)",
    flip: false,
    // Decorative hints shown in the placeholder
    previewLines: [
      { label: "Listening...", active: true },
      { label: "Intent recognized", active: true },
      { label: "Executing action", active: false },
    ],
  },
  {
    label: "AI Agents",
    headline: "Specialized operators\nfor every task.",
    description:
      "AstraOS dispatches purpose-built AI modules — each one trained to own a domain of your digital life, from email to code to scheduling.",
    bullets: [
      "Email, Dev, Calendar, and Creator operators",
      "Agents run in parallel when needed",
      "Results delivered back in natural language",
    ],
    accentColor: "#8b5cf6",
    glowColor: "rgba(139,92,246,0.15)",
    flip: true,
    previewLines: [
      { label: "Email Operator · active", active: true },
      { label: "Dev Operator · idle", active: false },
      { label: "Calendar Agent · active", active: true },
    ],
  },
  {
    label: "Desktop Automation",
    headline: "Full OS control.\nEvery app, every file.",
    description:
      "AstraOS operates at the system level — controlling apps, managing files, running scripts, and interacting with your entire desktop on your behalf.",
    bullets: [
      "Works with any macOS or Windows app",
      "File and folder management built in",
      "Scripting and terminal access included",
    ],
    accentColor: "#10b981",
    glowColor: "rgba(16,185,129,0.15)",
    flip: false,
    previewLines: [
      { label: "Opening Xcode...", active: true },
      { label: "Running test suite", active: true },
      { label: "3 tests failed — fixing now", active: false },
    ],
  },
];

function VideoPlaceholder({
  accentColor,
  glowColor,
  previewLines,
}: {
  accentColor: string;
  glowColor: string;
  previewLines: { label: string; active: boolean }[];
}) {
  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden aspect-4/3"
      style={{
        background: "var(--bg-terminal)",
        border: `1px solid ${accentColor}22`,
        boxShadow: `0 0 0 1px ${accentColor}10, 0 40px 80px rgba(0,0,0,0.5), 0 0 60px ${glowColor}`,
      }}
    >
      {/* Fake OS chrome */}
      <div
        className="flex items-center gap-2 px-4 py-3"
        style={{ borderBottom: `1px solid rgba(255,255,255,0.05)` }}
      >
        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <div
          className="ml-3 flex items-center gap-1.5 px-3 py-1 rounded"
          style={{ background: "var(--border-muted)" }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: accentColor }}
          />
          <span className="text-xs font-mono" style={{color:"var(--text-primary)"}}>AstraOS</span>
        </div>
      </div>

      {/* Body content */}
      <div className="flex flex-col items-center justify-center h-[calc(100%-44px)] relative px-8">
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(${accentColor} 1px, transparent 1px), linear-gradient(90deg, ${accentColor} 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Glow orb behind play */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${glowColor} 0%, transparent 65%)`,
          }}
        />

        {/* Play button */}
        <motion.div
          whileHover={{ scale: 1.08 }}
          className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 cursor-default"
          style={{
            background: `${accentColor}18`,
            border: `1px solid ${accentColor}35`,
            backdropFilter: "blur(10px)",
          }}
        >
          <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
            <path d="M2 2l16 9-16 9V2Z" fill={accentColor} fillOpacity="0.85" />
          </svg>
        </motion.div>

        <p className="relative z-10 text-xs font-mono mb-6 tracking-widest uppercase" style={{color:"var(--text-primary)"}}>
          Video coming soon
        </p>

        {/* Preview status lines */}
        <div
          className="relative z-10 w-full max-w-xs rounded-xl px-4 py-3 space-y-2.5"
          style={{
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          {previewLines.map((line, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-2.5"
              animate={line.active ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.25 }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.6 }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{
                  background: line.active ? accentColor : "var(--text-faint)",
                  boxShadow: line.active ? `0 0 6px ${accentColor}` : "none",
                }}
              />
              <span className="text-xs font-mono" style={{color:"var(--text-primary)"}}>{line.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 px-6">
      <div className="relative z-10 max-w-6xl mx-auto space-y-36">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-xs font-mono text-blue-400 tracking-widest uppercase">
            Capabilities
          </p>
        </motion.div>

        {FEATURES.map((f) => (
          <motion.div
            key={f.label}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
              f.flip ? "lg:[&>*:first-child]:order-2" : ""
            }`}
          >
            {/* Text side */}
            <div>
              <p
                className="text-xs font-mono tracking-widest uppercase mb-5"
                style={{ color: f.accentColor }}
              >
                {f.label}
              </p>

              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight  mb-6 leading-tight whitespace-pre-line" style={{color:"var(--text-primary)"}}>
                {f.headline}
              </h2>

              <p className="text-base leading-relaxed mb-8 max-w-md" style={{color:"var(--text-secondary)"}}>
                {f.description}
              </p>

              {/* Bullets */}
              <ul className="space-y-3.5">
                {f.bullets.map((b, bi) => (
                  <motion.li
                    key={bi}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 + bi * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    {/* Checkmark */}
                    <span
                      className="w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        background: `${f.accentColor}15`,
                        border: `1px solid ${f.accentColor}30`,
                      }}
                    >
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path
                          d="M1 4l3 3 5-6"
                          stroke={f.accentColor}
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-sm leading-relaxed" style={{color:"var(--text-secondary)"}}>{b}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Video placeholder side */}
            <VideoPlaceholder
              accentColor={f.accentColor}
              glowColor={f.glowColor}
              previewLines={f.previewLines}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
