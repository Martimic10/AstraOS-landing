"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useCallback } from "react";
import GlitchButton from "./GlitchButton";
import ThemeToggle from "./ThemeToggle";
import AppleDownloadButton from "./AppleDownloadButton";
import { useTheme } from "@/contexts/ThemeContext";

const NAV_LINKS = [
  { label: "Features", id: "features" },
  { label: "Demo", id: "demo" },
  { label: "How it Works", id: "how-it-works" },
  { label: "Operators", id: "operators" },
];

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&?*";

function useScramble(text: string) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number | null>(null);
  const scramble = useCallback(() => {
    if (!spanRef.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    let iter = 0;
    const len = text.length;
    const tick = () => {
      if (!spanRef.current) return;
      spanRef.current.textContent = text.split("").map((c, i) => {
        if (c === " ") return " ";
        if (i < iter) return c;
        return CHARS[Math.floor(Math.random() * CHARS.length)];
      }).join("");
      if (iter < len) { iter += 0.45; rafRef.current = requestAnimationFrame(tick); }
      else spanRef.current.textContent = text;
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [text]);
  const reset = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (spanRef.current) spanRef.current.textContent = text;
  }, [text]);
  return { spanRef, scramble, reset };
}

function MobileNavLink({ label, onClick }: { label: string; onClick: () => void }) {
  const { spanRef, scramble, reset } = useScramble(label);
  const { theme } = useTheme();
  return (
    <motion.button
      onHoverStart={scramble}
      onHoverEnd={reset}
      onClick={onClick}
      className="text-4xl sm:text-5xl font-semibold tracking-tight text-left cursor-pointer transition-colors duration-200"
      style={{ color: theme === "dark" ? "rgba(255,255,255,0.8)" : "rgba(10,15,46,0.8)" }}
      whileHover={{ x: 6 }}
      transition={{ duration: 0.2 }}
    >
      <span ref={spanRef}>{label}</span>
    </motion.button>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const { spanRef: menuRef, scramble: menuScramble, reset: menuReset } = useScramble(open ? "CLOSE" : "MENU");

  const scrollTo = (id: string) => {
    setOpen(false);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 300);
  };

  return (
    <>
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 sm:px-6"
      >
        <div
          className="flex items-center justify-between w-full max-w-5xl px-4 sm:px-5 py-2.5 rounded-md transition-colors duration-300"
          style={{
            background: "var(--bg-nav)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid var(--border-nav)",
          }}
        >
          {/* Logo */}
          <button
            onClick={() => { setOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="flex items-center gap-2.5 cursor-pointer shrink-0"
          >
            <div className="w-6 h-6 rounded-md bg-linear-to-br from-blue-500 to-violet-600 flex items-center justify-center">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                <path d="M8 2L14 12H2L8 2Z" fill="white" fillOpacity="0.95" />
              </svg>
            </div>
            <span className="font-semibold text-sm tracking-tight" style={{ color: "var(--text-primary)" }}>
              AstraOS
            </span>
          </button>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <GlitchButton key={item.id} onClick={() => scrollTo(item.id)} variant="text" size="sm">
                {item.label}
              </GlitchButton>
            ))}
          </div>

          {/* Right side: theme toggle + download */}
          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            <AppleDownloadButton size="sm" />
          </div>

          {/* Mobile: theme toggle + hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <motion.button
              onHoverStart={menuScramble}
              onHoverEnd={menuReset}
              onClick={() => setOpen((v) => !v)}
              className="flex items-center gap-2.5 px-3 py-1.5 rounded cursor-pointer transition-colors duration-300"
              style={{ border: "1px solid var(--border-nav)" }}
              whileTap={{ scale: 0.95 }}
            >
              <span
                ref={menuRef}
                className="text-xs font-mono font-semibold tracking-widest"
                style={{ color: isDark
                  ? (open ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.6)")
                  : (open ? "rgba(10,15,46,0.9)" : "rgba(10,15,46,0.6)")
                }}
              >
                {open ? "CLOSE" : "MENU"}
              </span>
              <div className="relative w-4 h-3.5 flex items-center justify-center">
                <motion.span
                  className="absolute block h-px w-full rounded-full origin-center"
                  style={{ background: "var(--text-primary)" }}
                  animate={open ? { rotate: 45 } : { rotate: 0, y: -4 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                />
                <motion.span
                  className="absolute block h-px w-full rounded-full origin-center"
                  style={{ background: "var(--text-primary)" }}
                  animate={open ? { rotate: -45 } : { rotate: 0, y: 4 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                />
              </div>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Full-screen mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col md:hidden transition-colors duration-300"
            style={{
              background: "var(--bg-overlay)",
              backdropFilter: "blur(32px)",
              WebkitBackdropFilter: "blur(32px)",
            }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "radial-gradient(ellipse 70% 50% at 50% 30%, rgba(59,130,246,0.06) 0%, transparent 70%)" }}
            />
            <div className="relative z-10 flex flex-col h-full px-6 pt-28 pb-12">
              <nav className="flex flex-col gap-6 flex-1 justify-center">
                {NAV_LINKS.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ duration: 0.35, delay: i * 0.07 }}
                  >
                    <MobileNavLink label={item.label} onClick={() => scrollTo(item.id)} />
                  </motion.div>
                ))}
              </nav>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, delay: 0.32 }}
                className="flex flex-col gap-4"
              >
                <div className="w-full h-px" style={{ background: "var(--border-subtle)" }} />
                <AppleDownloadButton size="lg" className="w-full justify-center" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
