"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const FAQS = [
  {
    q: "What exactly is AstraOS?",
    a: "AstraOS is an AI operating system that sits on top of your desktop. You control your entire computer using voice, natural language, and intelligent AI agents — no clicking required. It handles email, code, files, scheduling, and more.",
  },
  {
    q: "Does it work on Mac and Windows?",
    a: "Yes. AstraOS is built for both macOS and Windows. A Linux beta is planned post-launch. The core experience is identical across platforms.",
  },
  {
    q: "Is my data private?",
    a: "Completely. AstraOS runs locally on your machine by default. Nothing leaves your computer unless you explicitly enable cloud intelligence features. Your workflows, memory, and commands stay yours.",
  },
  {
    q: "What are Astra Intelligence Credits?",
    a: "Credits power optional cloud-based AI tasks — like advanced reasoning, web research, and heavy multi-step automation. The base product works fully offline. Credits are only needed if you want to extend AstraOS with cloud intelligence.",
  },
  {
    q: "Do I need an internet connection?",
    a: "No. AstraOS is local-first and works completely offline. An internet connection is only required if you choose to use cloud intelligence features via credits.",
  },
  {
    q: "When does the founding price end?",
    a: "The $49 founding price is locked to the first 200 users only. Once those slots are filled, the price permanently rises to $79. There's no other way to get the lower price after that.",
  },
  {
    q: "What's included in the lifetime plan?",
    a: "Everything: voice control, all AI operators (email, dev, calendar, creator), desktop automation, persistent memory, and all future updates — forever. One payment, no subscriptions.",
  },
  {
    q: "Can I use my own API keys?",
    a: "Yes. AstraOS supports bring-your-own-key for OpenAI, Anthropic, and other providers. You're never locked into a single model or provider.",
  },
];

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="border-b"
      style={{ borderColor: "var(--border-subtle)" }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between py-5 text-left cursor-pointer group gap-6"
      >
        <span
          className="text-sm sm:text-base font-medium transition-colors duration-200"
          style={{ color: open ? "var(--text-primary)" : "var(--text-secondary)" }}
        >
          {q}
        </span>

        {/* Plus / minus icon */}
        <span
          className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 transition-all duration-300"
          style={{
            background: open ? "rgba(79,156,249,0.12)" : "var(--border-muted)",
            border: `1px solid ${open ? "rgba(79,156,249,0.25)" : "var(--border-card-alt)"}`,
          }}
        >
          <motion.svg
            width="11"
            height="11"
            viewBox="0 0 11 11"
            fill="none"
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.25 }}
          >
            <path
              d="M5.5 1v9M1 5.5h9"
              stroke={open ? "#4f9cf9" : "var(--text-secondary)"}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </motion.svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="text-sm /40 leading-relaxed pb-5 max-w-2xl" style={{color:"var(--text-primary)"}}>
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  return (
    <section className="relative py-28 px-6">
      <div className="relative z-10 max-w-3xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-mono text-blue-400 tracking-widest uppercase mb-4">FAQ</p>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight " style={{color:"var(--text-primary)"}}>
            Questions answered.
          </h2>
        </motion.div>

        {/* FAQ list */}
        <div>
          {FAQS.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}
