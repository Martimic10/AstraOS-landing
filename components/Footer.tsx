"use client";

import { motion } from "framer-motion";

const NAV_LINKS = [
  { label: "Features", id: "features" },
  { label: "Demo", id: "demo" },
  { label: "How it Works", id: "how-it-works" },
  { label: "Operators", id: "operators" },
  { label: "Early Access", id: "waitlist" },
];

const SOCIAL_LINKS = [
  { label: "X / Twitter", href: "https://twitter.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "GitHub", href: "https://github.com" },
  { label: "hello@astraos.ai", href: "mailto:hello@astraos.ai" },
];

export default function Footer() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer
      className="relative pt-20 pb-8 px-6"
      style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Main grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] gap-12 md:gap-24 mb-16"
        >
          {/* Left — brand */}
          <div>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2.5 mb-4 cursor-pointer"
            >
              <div className="w-7 h-7 rounded-md bg-linear-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                  <path d="M8 2L14 12H2L8 2Z" fill="white" fillOpacity="0.95" />
                </svg>
              </div>
              <span className=" font-semibold text-base tracking-tight" style={{color:"var(--text-primary)"}}>AstraOS</span>
            </button>
            <p className="text-sm leading-relaxed max-w-55" style={{color:"var(--text-secondary)"}}>
              Your AI operating system. Talk to your computer. It works for you.
            </p>
          </div>

          {/* Navigation column */}
          <div>
            <p className="text-xs font-mono uppercase tracking-widest mb-6" style={{color:"var(--text-secondary)"}}>
              Navigation
            </p>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="text-white/50 text-sm hover: transition-colors duration-200 cursor-pointer" style={{color:"var(--text-primary)"}}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social column */}
          <div>
            <p className="text-xs font-mono uppercase tracking-widest mb-6" style={{color:"var(--text-secondary)"}}>
              Social
            </p>
            <ul className="space-y-4">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/50 text-sm hover: transition-colors duration-200" style={{color:"var(--text-primary)"}}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Divider */}
        <div
          className="w-full h-px mb-8"
          style={{ background: "var(--border-subtle)" }}
        />

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
        >
          <p className="text-xs font-mono" style={{color:"var(--text-secondary)"}}>
            2026 Copyright © AstraOS. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs font-mono" style={{color:"var(--text-primary)"}}>
            <span className="hover:/40 transition-colors cursor-pointer" style={{color:"var(--text-primary)"}}>Privacy Policy</span>
            <span className="hover:/40 transition-colors cursor-pointer" style={{color:"var(--text-primary)"}}>Terms of Use</span>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}
