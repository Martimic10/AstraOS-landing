"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import GlitchButton from "./GlitchButton";

const STEPS = [
  {
    number: "01",
    label: "Step 01",
    title: "Activate\nAstraOS",
    description:
      'Say "Hey Astra" or hit your shortcut. AstraOS wakes instantly — no lag, no loading screen.',
    bullets: ["Wake word or custom shortcut", "Sub-100ms activation", "Always listening, never recording"],
    accentColor: "#4f9cf9",
  },
  {
    number: "02",
    label: "Step 02",
    title: "Speak\nNaturally",
    description:
      "Tell AstraOS what you need in plain language. No commands to memorize, no syntax to learn.",
    bullets: ["Full sentence understanding", "Understands context from prior steps", "Works in 40+ languages"],
    accentColor: "#8b5cf6",
  },
  {
    number: "03",
    label: "Step 03",
    title: "AI Executes\nInstantly",
    description:
      "AstraOS dispatches the right operator, takes action across your OS, and reports back in seconds.",
    bullets: ["Parallel agent execution", "Real actions — not suggestions", "Results in plain language"],
    accentColor: "#10b981",
  },
];

// ─── Left panel visuals per step ───────────────────────────────────────────

function PanelActivate({ accent }: { accent: string }) {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-6 px-8">
      {/* Pulse ring */}
      <div className="relative flex items-center justify-center">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{ border: `1px solid ${accent}`, width: 48 + i * 36, height: 48 + i * 36 }}
            animate={{ opacity: [0.4, 0, 0.4], scale: [1, 1.08, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center z-10"
          style={{ background: `${accent}20`, border: `1px solid ${accent}50` }}
        >
          <span className="w-3 h-3 rounded-full animate-pulse" style={{ background: accent }} />
        </div>
      </div>
      {/* Card */}
      <div
        className="w-full max-w-xs rounded-xl p-5"
        style={{ background: "var(--border-muted)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <p className="text-xs font-mono mb-3 uppercase tracking-widest" style={{color:"var(--text-primary)"}}>AstraOS</p>
        <div className="flex items-center gap-2 mb-2">
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: accent }} />
          <p className="text-sm font-mono" style={{color:"var(--text-secondary)"}}>Listening...</p>
        </div>
        <p className="text-xs font-mono" style={{color:"var(--text-secondary)"}}>Say "Hey Astra" to begin</p>
      </div>
    </div>
  );
}

function PanelSpeak({ accent }: { accent: string }) {
  const heights = [18, 30, 44, 28, 38, 50, 22, 34, 48, 26, 40, 52, 20, 32, 44, 28];
  return (
    <div className="flex flex-col items-center justify-center h-full gap-6 px-8">
      {/* Waveform */}
      <div className="flex items-center gap-0.5 h-14">
        {heights.map((h, i) => (
          <motion.div
            key={i}
            className="w-1 rounded-full"
            style={{ background: `linear-gradient(to top, ${accent}80, ${accent})` }}
            animate={{ height: [`${h * 0.3}px`, `${h}px`, `${h * 0.3}px`] }}
            transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.07, ease: "easeInOut" }}
          />
        ))}
      </div>
      {/* Transcript card */}
      <div
        className="w-full max-w-xs rounded-xl p-5"
        style={{ background: "var(--border-muted)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <p className="text-xs font-mono mb-3 uppercase tracking-widest" style={{color:"var(--text-primary)"}}>Transcribing</p>
        <p className="text-sm font-mono leading-relaxed" style={{color:"var(--text-secondary)"}}>
          &ldquo;Summarize my emails and draft responses for the top five&hellip;&rdquo;
        </p>
        <div className="flex items-center gap-1.5 mt-3">
          <span className="cursor-blink text-xs font-mono" style={{ color: accent }}>_</span>
          <p className="text-xs font-mono" style={{color:"var(--text-secondary)"}}>Intent recognized</p>
        </div>
      </div>
    </div>
  );
}

function PanelExecute({ accent }: { accent: string }) {
  const lines = [
    { text: "Email Operator activated", done: true },
    { text: "Scanning 12 emails", done: true },
    { text: "Analyzing by priority", done: true },
    { text: "Drafting 5 responses...", done: false, active: true },
    { text: "Ready for review", done: false, active: false },
  ];
  return (
    <div className="flex flex-col items-center justify-center h-full gap-6 px-8">
      <div
        className="w-full max-w-xs rounded-xl p-5"
        style={{ background: "var(--border-muted)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <p className="text-xs font-mono uppercase tracking-widest" style={{color:"var(--text-primary)"}}>Execution Log</p>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: accent }} />
            <span className="text-xs font-mono" style={{color:"var(--text-primary)"}}>running</span>
          </span>
        </div>
        <div className="space-y-2.5">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-2.5"
              animate={line.active ? { opacity: [0.6, 1, 0.6] } : {}}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <span
                className="text-xs font-mono shrink-0"
                style={{ color: line.done ? accent : line.active ? accent : "var(--text-faint)" }}
              >
                {line.done ? "✓" : line.active ? "›" : "○"}
              </span>
              <span
                className="text-xs font-mono"
                style={{ color: line.done ? "var(--text-secondary)" : line.active ? "var(--text-primary)" : "var(--text-faint)" }}
              >
                {line.text}
              </span>
              {line.active && <span className="cursor-blink text-xs font-mono" style={{ color: accent }}>_</span>}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

const PANELS = [PanelActivate, PanelSpeak, PanelExecute];

const PANEL_GRADIENTS = [
  "radial-gradient(ellipse at 30% 40%, rgba(79,156,249,0.18) 0%, rgba(10,15,50,0.95) 70%)",
  "radial-gradient(ellipse at 60% 30%, rgba(139,92,246,0.18) 0%, rgba(10,15,50,0.95) 70%)",
  "radial-gradient(ellipse at 40% 60%, rgba(16,185,129,0.18) 0%, rgba(10,15,50,0.95) 70%)",
];

// ─── Main component ─────────────────────────────────────────────────────────

function StepCard({ s, Panel, gradient, index }: {
  s: typeof STEPS[0];
  Panel: ({ accent }: { accent: string }) => React.JSX.Element;
  gradient: string;
  index: number;
}) {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className="flex gap-5"
    >
      {/* Left: vertical line + dot */}
      <div className="flex flex-col items-center pt-1 shrink-0">
        <div
          className="w-2 h-2 rounded-full shrink-0"
          style={{ background: s.accentColor, boxShadow: `0 0 8px ${s.accentColor}` }}
        />
        {index < 2 && (
          <div className="w-px flex-1 mt-2" style={{ background: "var(--border-card-alt)", minHeight: "40px" }} />
        )}
      </div>

      {/* Right: content */}
      <div className="flex-1 pb-16">
        <p className="text-xs font-mono tracking-widest uppercase mb-3" style={{ color: s.accentColor }}>
          {s.label}
        </p>
        <h2 className="text-3xl font-semibold tracking-tight  mb-4 leading-tight whitespace-pre-line" style={{color:"var(--text-primary)"}}>
          {s.title}
        </h2>
        <p className="text-sm leading-relaxed mb-6" style={{color:"var(--text-secondary)"}}>{s.description}</p>

        {/* Visual card */}
        <div
          className="w-full rounded-xl overflow-hidden mb-6"
          style={{
            background: gradient,
            border: `1px solid ${s.accentColor}20`,
            height: "260px",
            boxShadow: `0 0 40px ${s.accentColor}08`,
          }}
        >
          <div className="flex items-center gap-1.5 px-3 py-2.5" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div className="w-2 h-2 rounded-full bg-[#ff5f57]" />
            <div className="w-2 h-2 rounded-full bg-[#febc2e]" />
            <div className="w-2 h-2 rounded-full bg-[#28c840]" />
            <span className="ml-1 text-xs font-mono" style={{color:"var(--text-primary)"}}>AstraOS</span>
          </div>
          <div className="h-[calc(100%-36px)]">
            <Panel accent={s.accentColor} />
          </div>
        </div>

        {/* Bullets */}
        <ul className="space-y-2.5 mb-7">
          {s.bullets.map((b, i) => (
            <li key={i} className="flex items-center gap-3">
              <span className="w-4 h-4 rounded flex items-center justify-center shrink-0"
                style={{ background: `${s.accentColor}15`, border: `1px solid ${s.accentColor}30` }}>
                <svg width="8" height="7" viewBox="0 0 8 7" fill="none">
                  <path d="M1 3.5l2 2 4-4" stroke={s.accentColor} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-sm" style={{color:"var(--text-secondary)"}}>{b}</span>
            </li>
          ))}
        </ul>

        <GlitchButton onClick={() => scrollTo("waitlist")} variant="outline" size="sm" arrow>
          Get Early Access
        </GlitchButton>
      </div>
    </motion.div>
  );
}

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v < 0.33) setActiveStep(0);
    else if (v < 0.66) setActiveStep(1);
    else setActiveStep(2);
  });

  const barScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const ActivePanel = PANELS[activeStep];
  const step = STEPS[activeStep];

  /* ── Mobile: simple stacked layout ── */
  if (isMobile) {
    return (
      <section id="how-it-works" className="relative py-20 px-5">
        <div className="max-w-lg mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono text-blue-400 tracking-widest uppercase mb-12 text-center"
          >
            How it works
          </motion.p>
          {STEPS.map((s, i) => (
            <StepCard
              key={s.number}
              s={s}
              Panel={PANELS[i]}
              gradient={PANEL_GRADIENTS[i]}
              index={i}
            />
          ))}
        </div>
      </section>
    );
  }

  /* ── Desktop: sticky scroll layout ── */
  return (
    <section id="how-it-works" ref={sectionRef} className="relative" style={{ height: "300vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden flex items-stretch">
        <div className="absolute inset-0 dark-glow" style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(10,15,50,0.4) 0%, transparent 70%)" }} />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-[1fr_48px_1fr] gap-0 py-20">

          {/* Left: visual card */}
          <div className="flex items-center justify-center pr-8">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full max-w-lg rounded-2xl overflow-hidden"
              style={{
                background: PANEL_GRADIENTS[activeStep],
                border: `1px solid ${step.accentColor}20`,
                height: "min(520px, 70vh)",
                boxShadow: `0 0 60px ${step.accentColor}10, 0 40px 80px rgba(0,0,0,0.4)`,
              }}
            >
              <div className="flex items-center gap-2 px-4 py-3 shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 text-xs font-mono" style={{color:"var(--text-primary)"}}>AstraOS — {step.label}</span>
              </div>
              <div className="flex-1 h-[calc(100%-44px)]">
                <ActivePanel accent={step.accentColor} />
              </div>
            </motion.div>
          </div>

          {/* Center: progress bar */}
          <div className="flex flex-col items-center justify-center relative">
            <div className="absolute w-px" style={{ top: "10%", bottom: "10%", background: "var(--border-card-alt)" }} />
            <motion.div className="absolute w-px origin-top" style={{ top: "10%", bottom: "10%", background: "linear-gradient(to bottom, #4f9cf9, #8b5cf6, #10b981)", scaleY: barScaleY }} />
            {STEPS.map((s, i) => {
              const topPct = 10 + i * 40;
              const isActive = i <= activeStep;
              return (
                <div key={i} className="absolute flex items-center" style={{ top: `${topPct}%` }}>
                  <motion.div
                    className="w-2 h-2 rounded-full -translate-x-0.75"
                    animate={{ background: isActive ? s.accentColor : "var(--text-faint)", boxShadow: isActive ? `0 0 8px ${s.accentColor}` : "none" }}
                    transition={{ duration: 0.4 }}
                  />
                  <span className="absolute right-5 text-xs font-mono" style={{ color: isActive ? "var(--text-secondary)" : "var(--text-faint)" }}>
                    {s.number}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Right: text */}
          <div className="flex items-center justify-start pl-8">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="max-w-md"
            >
              <p className="text-xs font-mono tracking-widest uppercase mb-4" style={{ color: step.accentColor }}>{step.label}</p>
              <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight  mb-6 leading-tight whitespace-pre-line" style={{color:"var(--text-primary)"}}>{step.title}</h2>
              <p className="text-base leading-relaxed mb-8" style={{color:"var(--text-secondary)"}}>{step.description}</p>
              <ul className="space-y-3 mb-10">
                {step.bullets.map((b, i) => (
                  <motion.li key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08 }} className="flex items-center gap-3">
                    <span className="w-4 h-4 rounded flex items-center justify-center shrink-0" style={{ background: `${step.accentColor}15`, border: `1px solid ${step.accentColor}30` }}>
                      <svg width="8" height="7" viewBox="0 0 8 7" fill="none">
                        <path d="M1 3.5l2 2 4-4" stroke={step.accentColor} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span className="text-sm" style={{color:"var(--text-secondary)"}}>{b}</span>
                  </motion.li>
                ))}
              </ul>
              <GlitchButton onClick={() => scrollTo("waitlist")} variant="outline" size="md" arrow>
                Get Early Access
              </GlitchButton>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
