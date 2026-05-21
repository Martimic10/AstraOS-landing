"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const OPERATORS = [
  {
    id: "email",
    name: "Email Operator",
    icon: "✉",
    color: "from-blue-500 to-blue-700",
    glow: "rgba(59,130,246,0.25)",
    borderColor: "rgba(59,130,246,0.2)",
    badge: "inbox",
    command: '"Summarize my unread emails and draft replies."',
    steps: ["Scanning 12 unread emails", "Categorizing by priority", "Drafting 5 responses"],
    result: "5 drafts ready · 12 emails processed",
  },
  {
    id: "dev",
    name: "Dev Operator",
    icon: "</>",
    color: "from-violet-500 to-purple-700",
    glow: "rgba(139,92,246,0.25)",
    borderColor: "rgba(139,92,246,0.2)",
    badge: "code",
    command: '"Write unit tests for my auth module."',
    steps: ["Reading auth module", "Analyzing edge cases", "Generating test suite"],
    result: "24 tests written · 100% coverage",
  },
  {
    id: "productivity",
    name: "Productivity Operator",
    icon: "◈",
    color: "from-emerald-500 to-teal-700",
    glow: "rgba(16,185,129,0.25)",
    borderColor: "rgba(16,185,129,0.2)",
    badge: "tasks",
    command: '"Schedule my week and block focus time."',
    steps: ["Reading calendar", "Analyzing workload", "Blocking 12 focus blocks"],
    result: "Week optimized · Focus time protected",
  },
  {
    id: "creator",
    name: "Creator Operator",
    icon: "✦",
    color: "from-orange-500 to-pink-600",
    glow: "rgba(249,115,22,0.25)",
    borderColor: "rgba(249,115,22,0.2)",
    badge: "create",
    command: '"Write a Twitter thread from my notes."',
    steps: ["Parsing 8 notes", "Structuring narrative", "Drafting 12-tweet thread"],
    result: "Thread ready · 847 words → 12 tweets",
  },
];

function OperatorCard({ op, isActive, onClick }: {
  op: typeof OPERATORS[0];
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="relative rounded-2xl p-5 cursor-pointer transition-all duration-300"
      style={{
        background: isActive
          ? `radial-gradient(circle at 30% 30%, ${op.glow}20, rgba(12,16,40,0.8))`
          : "var(--bg-card)",
        border: `1px solid ${isActive ? op.borderColor : "var(--border-muted)"}`,
        backdropFilter: "blur(20px)",
        boxShadow: isActive ? `0 0 30px ${op.glow}30` : "none",
      }}
    >
      {/* Badge */}
      <div className="flex items-center justify-between mb-4">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-mono text-sm bg-gradient-to-br ${op.color}`}
          style={{ boxShadow: `0 0 16px ${op.glow}` }}
        >
          {op.icon}
        </div>
        <span
          className="text-xs font-mono px-2 py-0.5 rounded-full"
          style={{
            background: `${op.glow}15`,
            border: `1px solid ${op.borderColor}`,
            color: "var(--text-secondary)",
          }}
        >
          {op.badge}
        </span>
      </div>

      <h3 className=" font-semibold mb-1" style={{color:"var(--text-primary)"}}>{op.name}</h3>
      <p className="text-xs font-mono leading-relaxed" style={{color:"var(--text-secondary)"}}>{op.command}</p>

      {/* Active indicator */}
      {isActive && (
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          className="absolute bottom-0 left-0 h-px rounded-b-2xl"
          style={{
            background: `linear-gradient(90deg, transparent, ${op.glow}, transparent)`,
          }}
          transition={{ duration: 0.4 }}
        />
      )}
    </motion.div>
  );
}

function OperatorPreview({ op }: { op: typeof OPERATORS[0] }) {
  return (
    <motion.div
      key={op.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
      className="rounded-2xl p-6"
      style={{
        background: "var(--bg-terminal)",
        border: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className={`w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-mono bg-gradient-to-br ${op.color}`}
        >
          {op.icon}
        </div>
        <div>
          <p className=" text-sm font-medium" style={{color:"var(--text-primary)"}}>{op.name}</p>
          <p className="text-xs" style={{color:"var(--text-secondary)"}}>Active · Processing</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono" style={{color:"var(--text-primary)"}}>running</span>
        </div>
      </div>

      {/* Command */}
      <div
        className="px-4 py-3 rounded-xl mb-5 font-mono text-sm text-white/70"
        style={{
          background: "rgba(255,255,255,0.03)",
          border: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <span className="mr-2" style={{color:"var(--text-secondary)"}}>you →</span>
        {op.command}
      </div>

      {/* Steps */}
      <div className="space-y-2.5 mb-5">
        {op.steps.map((step, i) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.12 }}
            className="flex items-center gap-3"
          >
            <motion.div
              className="w-4 h-4 rounded-full flex items-center justify-center shrink-0"
              style={{
                background: `${op.glow}20`,
                border: `1px solid ${op.borderColor}`,
              }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
            >
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: op.glow.replace("0.25", "0.8") }}
              />
            </motion.div>
            <span className="text-xs font-mono" style={{color:"var(--text-secondary)"}}>{step}</span>
          </motion.div>
        ))}
      </div>

      {/* Result */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="px-4 py-3 rounded-xl"
        style={{
          background: `${op.glow}08`,
          border: `1px solid ${op.borderColor}`,
        }}
      >
        <span className="text-xs font-mono" style={{color:"var(--text-primary)"}}>
          ✓ {op.result}
        </span>
      </motion.div>
    </motion.div>
  );
}

export default function OperatorsSection() {
  const [activeId, setActiveId] = useState(OPERATORS[0].id);
  const activeOp = OPERATORS.find((o) => o.id === activeId)!;

  return (
    <section id="operators" className="relative py-32 px-6">
      <div
        className="absolute inset-0 dark-glow"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(10,15,60,0.35) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-blue-400 tracking-widest uppercase mb-4">
            Operators
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight  mb-4" style={{color:"var(--text-primary)"}}>
            Plug-in intelligence
            <br />
            <span className="gradient-text-blue">for every workflow.</span>
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{color:"var(--text-secondary)"}}>
            Each operator is a specialized AI module trained to own a domain of your digital life.
          </p>
        </motion.div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Operator cards */}
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 sm:gap-4 content-start">
            {OPERATORS.map((op, i) => (
              <motion.div
                key={op.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <OperatorCard
                  op={op}
                  isActive={activeId === op.id}
                  onClick={() => setActiveId(op.id)}
                />
              </motion.div>
            ))}
          </div>

          {/* Preview panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <OperatorPreview op={activeOp} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
