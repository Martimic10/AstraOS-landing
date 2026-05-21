"use client";

import { motion } from "framer-motion";
import { useRef, useCallback, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function AppleIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size}>
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

interface AppleDownloadButtonProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
}

const PADDING = { sm: "8px 16px", md: "11px 22px", lg: "14px 28px" };
const FONT   = { sm: "13px",    md: "14px",    lg: "16px" };
const ICON   = { sm: 14,       md: 15,        lg: 17 };

export default function AppleDownloadButton({
  size = "md",
  className = "",
  onClick,
}: AppleDownloadButtonProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const rafRef  = useRef<number | null>(null);
  const [hovered, setHovered] = useState(false);

  const scramble = useCallback(() => {
    const text = "Download for Mac";
    if (!spanRef.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    let iter = 0;
    const tick = () => {
      if (!spanRef.current) return;
      spanRef.current.textContent = text.split("").map((c, i) => {
        if (c === " ") return " ";
        if (i < iter) return c;
        return CHARS[Math.floor(Math.random() * CHARS.length)];
      }).join("");
      if (iter < text.length) { iter += 0.5; rafRef.current = requestAnimationFrame(tick); }
      else spanRef.current.textContent = text;
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const reset = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (spanRef.current) spanRef.current.textContent = "Download for Mac";
  }, []);

  return (
    <motion.button
      onHoverStart={() => { setHovered(true); scramble(); }}
      onHoverEnd={() => { setHovered(false); reset(); }}
      onClick={() => {
        document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
        onClick?.();
      }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center gap-2.5 rounded-md font-medium select-none cursor-pointer overflow-hidden transition-all duration-200 ${className}`}
      style={{
        background: hovered ? "#ffffff" : "rgba(255,255,255,0.95)",
        border: "1px solid rgba(255,255,255,0.2)",
        boxShadow: hovered
          ? "0 0 30px rgba(255,255,255,0.2), 0 4px 20px rgba(0,0,0,0.3)"
          : "0 0 0 rgba(255,255,255,0)",
        color: "#060c28",
        padding: PADDING[size],
        fontSize: FONT[size],
        fontFamily: "var(--font-geist-sans), Inter, sans-serif",
      }}
    >
      <AppleIcon size={ICON[size]} />
      <span ref={spanRef}>Download for Mac</span>
    </motion.button>
  );
}
