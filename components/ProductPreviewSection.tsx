"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ACTIVE_AGENTS = [
  { name: "Email Operator", status: "active", task: "Drafting 3 responses...", color: "#3b82f6" },
  { name: "Dev Operator", status: "idle", task: "Waiting for input", color: "#8b5cf6" },
  { name: "Calendar Agent", status: "active", task: "Blocking focus time...", color: "#10b981" },
];

const TASK_FEED = [
  { time: "just now", text: "Email replies drafted → 3 items", icon: "✉", color: "#3b82f6" },
  { time: "1m ago", text: "Meeting scheduled with team", icon: "◈", color: "#10b981" },
  { time: "3m ago", text: "Unit tests generated → auth.ts", icon: "</>", color: "#8b5cf6" },
  { time: "8m ago", text: "Summary report compiled", icon: "✦", color: "#f97316" },
];

function WaveformBar({ height, delay }: { height: number; delay: number }) {
  return (
    <motion.div
      className="w-1 rounded-full"
      style={{
        background: "linear-gradient(to top, rgba(59,130,246,0.6), rgba(139,92,246,0.6))",
        height: `${height}px`,
      }}
      animate={{ height: [`${height * 0.3}px`, `${height}px`, `${height * 0.3}px`] }}
      transition={{ duration: 1.2, repeat: Infinity, delay, ease: "easeInOut" }}
    />
  );
}

export default function ProductPreviewSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const heights = [16, 28, 40, 24, 36, 44, 20, 32, 48, 28, 16, 36, 24, 44, 20, 32];

  return (
    <section className="relative py-32 px-6 overflow-hidden" ref={ref}>
      {/* Background glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(15,30,100,0.25) 0%, transparent 70%)",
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
            Command Center
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white mb-4">
            Your desktop,
            <br />
            <span className="gradient-text">reimagined.</span>
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            A unified AI interface over your entire operating system.
          </p>
        </motion.div>

        {/* Product mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: "rgba(5,8,25,0.9)",
            border: "1px solid rgba(79,156,249,0.12)",
            boxShadow:
              "0 0 0 1px rgba(79,156,249,0.05), 0 60px 120px rgba(0,0,0,0.7), 0 0 100px rgba(59,130,246,0.06)",
          }}
        >
          {/* OS titlebar */}
          <div
            className="flex items-center justify-between px-5 py-3.5"
            style={{
              background: "rgba(255,255,255,0.02)",
              borderBottom: "1px solid rgba(255,255,255,0.04)",
            }}
          >
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex items-center gap-2">
              <div
                className="flex items-center gap-1.5 px-3 py-1 rounded-full"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-xs text-white/40 font-mono">AstraOS — Active</span>
              </div>
            </div>
            <div className="text-xs text-white/20 font-mono">9:41 AM</div>
          </div>

          {/* Main UI layout */}
          <div className="grid grid-cols-12 min-h-[480px]">
            {/* Sidebar — hidden on mobile */}
            <div
              className="hidden md:flex col-span-3 p-5 flex-col gap-5"
              style={{ borderRight: "1px solid rgba(255,255,255,0.04)" }}
            >
              {/* Agents list */}
              <div>
                <p className="text-xs font-mono text-white/25 uppercase tracking-widest mb-3">
                  Agents
                </p>
                <div className="space-y-2">
                  {ACTIVE_AGENTS.map((agent) => (
                    <motion.div
                      key={agent.name}
                      whileHover={{ x: 2 }}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-default"
                      style={{
                        background:
                          agent.status === "active"
                            ? `${agent.color}10`
                            : "rgba(255,255,255,0.02)",
                        border: `1px solid ${
                          agent.status === "active"
                            ? `${agent.color}25`
                            : "rgba(255,255,255,0.04)"
                        }`,
                      }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{
                          background: agent.status === "active" ? agent.color : "rgba(255,255,255,0.15)",
                          boxShadow:
                            agent.status === "active" ? `0 0 6px ${agent.color}` : "none",
                        }}
                      />
                      <div className="min-w-0">
                        <p className="text-white/70 text-xs font-medium truncate">{agent.name}</p>
                        <p className="text-white/25 text-xs truncate">{agent.task}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Task feed */}
              <div className="flex-1">
                <p className="text-xs font-mono text-white/25 uppercase tracking-widest mb-3">
                  Feed
                </p>
                <div className="space-y-2">
                  {TASK_FEED.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-start gap-2 py-1.5"
                    >
                      <span
                        className="w-5 h-5 rounded flex items-center justify-center text-xs shrink-0 mt-0.5"
                        style={{ background: `${item.color}15` }}
                      >
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="text-white/50 text-xs leading-tight">{item.text}</p>
                        <p className="text-white/20 text-xs">{item.time}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Main panel — full width on mobile */}
            <div className="col-span-12 md:col-span-9 p-4 md:p-6 flex flex-col gap-5">
              {/* Voice input area */}
              <div
                className="relative rounded-2xl p-5 flex items-center gap-5"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  border: "1px solid rgba(79,156,249,0.1)",
                }}
              >
                {/* Waveform */}
                <div className="flex items-center gap-0.5 h-12">
                  {heights.map((h, i) => (
                    <WaveformBar key={i} height={h} delay={i * 0.08} />
                  ))}
                </div>

                {/* Command text */}
                <div className="flex-1">
                  <p className="text-white/80 text-sm font-mono">
                    &ldquo;Summarize my emails and draft responses for the top 5.&rdquo;
                  </p>
                  <p className="text-white/25 text-xs mt-1">Email Operator activated</p>
                </div>

                {/* Status */}
                <div
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full shrink-0"
                  style={{
                    background: "rgba(59,130,246,0.1)",
                    border: "1px solid rgba(59,130,246,0.2)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                  <span className="text-xs text-blue-400 font-mono">Processing</span>
                </div>
              </div>

              {/* Output panel */}
              <div className="grid grid-cols-2 gap-4 flex-1">
                {/* Execution log */}
                <div
                  className="rounded-2xl p-4"
                  style={{
                    background: "rgba(255,255,255,0.015)",
                    border: "1px solid rgba(255,255,255,0.05)",
                  }}
                >
                  <p className="text-xs font-mono text-white/25 mb-3 uppercase tracking-widest">
                    Execution Log
                  </p>
                  <div className="space-y-2 font-mono text-xs">
                    {[
                      { text: "Operator initialized", done: true },
                      { text: "Scanning inbox...", done: true },
                      { text: "12 emails found", done: true },
                      { text: "Drafting responses...", done: false, active: true },
                      { text: "Ready for review", done: false, active: false },
                    ].map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.5 + i * 0.15 }}
                        className={`flex items-center gap-2 ${
                          line.done
                            ? "text-white/50"
                            : line.active
                            ? "text-blue-400"
                            : "text-white/15"
                        }`}
                      >
                        <span className="w-3">
                          {line.done ? "✓" : line.active ? "›" : "○"}
                        </span>
                        {line.text}
                        {line.active && (
                          <span className="cursor-blink ml-0.5">_</span>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="flex flex-col gap-3">
                  {[
                    { label: "Emails Processed", value: "12", color: "#3b82f6" },
                    { label: "Drafts Created", value: "5", color: "#8b5cf6" },
                    { label: "Time Saved", value: "~23 min", color: "#10b981" },
                  ].map((stat) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.6 }}
                      className="flex-1 rounded-xl p-4 flex flex-col justify-between"
                      style={{
                        background: `${stat.color}08`,
                        border: `1px solid ${stat.color}18`,
                      }}
                    >
                      <p className="text-white/30 text-xs">{stat.label}</p>
                      <p
                        className="text-2xl font-semibold"
                        style={{ color: stat.color }}
                      >
                        {stat.value}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
