"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const DEMO_FLOW: Message[] = [
  { type: "user", text: "Summarize my emails and draft responses for the top 5.", delay: 0 },
  { type: "system", text: "Activating Email Operator...", delay: 600 },
  { type: "system", text: "Connecting to inbox...", delay: 1200 },
  { type: "status", text: "12 unread emails found", delay: 1900 },
  { type: "system", text: "Analyzing threads by priority...", delay: 2600 },
  { type: "system", text: "Drafting responses with context...", delay: 3400 },
  { type: "status", text: "5 drafts ready for review", delay: 4300 },
  { type: "result", text: "Done. Tap to review your drafts →", delay: 5000 },
];

type MessageType = "user" | "system" | "status" | "result";

interface Message {
  type: MessageType;
  text: string;
  delay: number;
}

function TerminalMessage({ msg }: { msg: Message }) {
  const colors: Record<MessageType, string> = {
    user: "text-blue-300",
    system: "text-white/60",
    status: "text-emerald-400",
    result: "text-violet-300",
  };

  const prefixes: Record<MessageType, string> = {
    user: "you",
    system: "astra",
    status: "›",
    result: "✓",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`flex items-start gap-3 ${msg.type === "user" ? "mt-4" : "mt-1.5"}`}
    >
      <span
        className={`text-xs font-mono mt-0.5 w-10 shrink-0 ${
          msg.type === "user" ? "text-blue-400 font-semibold" : "text-white/25"
        }`}
      >
        {prefixes[msg.type]}
      </span>
      <span
        className={`text-sm font-mono leading-relaxed ${colors[msg.type]} ${
          msg.type === "user" ? "font-medium" : ""
        }`}
      >
        {msg.type === "system" && (
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-400/60 mr-2 mb-0.5 animate-pulse" />
        )}
        {msg.text}
      </span>
    </motion.div>
  );
}

function LiveIndicator() {
  return (
    <div className="flex items-center gap-1.5">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
      <span className="text-xs font-mono" style={{color:"var(--text-primary)"}}>LIVE</span>
    </div>
  );
}

export default function DemoSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!isInView || isRunning) return;
    setIsRunning(true);
    setVisibleMessages([]);
    setIsComplete(false);

    DEMO_FLOW.forEach((msg, i) => {
      setTimeout(() => {
        setVisibleMessages((prev) => [...prev, msg]);
        if (i === DEMO_FLOW.length - 1) setIsComplete(true);
      }, msg.delay);
    });
  }, [isInView]);

  const replay = () => {
    setVisibleMessages([]);
    setIsComplete(false);
    setIsRunning(false);
    setTimeout(() => setIsRunning(false), 50);
    DEMO_FLOW.forEach((msg) => {
      setTimeout(() => {
        setVisibleMessages((prev) => [...prev, msg]);
        if (msg === DEMO_FLOW[DEMO_FLOW.length - 1]) setIsComplete(true);
      }, msg.delay);
    });
  };

  return (
    <section id="demo" className="relative py-32 px-6" ref={ref}>
      {/* Background */}
      <div
        className="absolute inset-0 dark-glow"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(15,30,80,0.3) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-0 sm:px-0">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-blue-400 tracking-widest uppercase mb-4">
            Live Demo
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight  mb-4" style={{color:"var(--text-primary)"}}>
            Watch AstraOS work.
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{color:"var(--text-secondary)"}}>
            Speak naturally. AstraOS understands intent and executes — no clicks required.
          </p>
        </motion.div>

        {/* Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden"
          style={{
            background: "var(--bg-terminal)",
            border: "1px solid rgba(79,156,249,0.15)",
            boxShadow:
              "0 0 0 1px rgba(79,156,249,0.05), 0 40px 80px rgba(0,0,0,0.6), 0 0 80px rgba(79,156,249,0.05)",
          }}
        >
          {/* Terminal titlebar */}
          <div
            className="flex items-center justify-between px-4 py-3"
            style={{
              background: "rgba(255,255,255,0.02)",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <div className="w-3 h-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono" style={{color:"var(--text-primary)"}}>AstraOS Terminal</span>
              <LiveIndicator />
            </div>
            <div className="w-16" />
          </div>

          {/* Terminal body */}
          <div className="p-6 min-h-80">
            <div className="mb-6 flex items-center gap-2">
              <span className="text-xs font-mono" style={{color:"var(--text-primary)"}}>astra@system</span>
              <span className="text-xs font-mono" style={{color:"var(--text-primary)"}}>~</span>
              <span className="cursor-blink text-blue-400 text-sm font-mono">_</span>
            </div>

            <div>
              {visibleMessages.map((msg, i) => (
                <TerminalMessage key={i} msg={msg} />
              ))}

              {/* Typing cursor while running */}
              {!isComplete && isRunning && visibleMessages.length > 0 && (
                <motion.div
                  className="flex items-center gap-2 mt-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <span className="text-xs font-mono w-10" style={{color:"var(--text-primary)"}}>astra</span>
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-blue-400/40"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Bottom status bar */}
          <div
            className="px-6 py-3 flex items-center justify-between"
            style={{
              background: "rgba(255,255,255,0.015)",
              borderTop: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <div className="flex items-center gap-4 text-xs font-mono" style={{color:"var(--text-primary)"}}>
              <span>Email Operator</span>
              <span>·</span>
              <span>gpt-4o</span>
            </div>
            {isComplete && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                onClick={replay}
                className="text-xs font-mono text-blue-400/60 hover:text-blue-400 transition-colors cursor-pointer"
              >
                replay ↺
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Command suggestions */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {[
            "Write me a unit test for this function",
            "Schedule a meeting with the team",
            "Find all TODO comments in my project",
            "Draft a weekly summary",
          ].map((cmd) => (
            <div
              key={cmd}
              className="px-4 py-2 rounded-full text-xs font-mono text-white/30"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              &ldquo;{cmd}&rdquo;
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
