"use client";

import { useRef, useCallback, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&?*";

function useTextScramble(text: string) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number | null>(null);

  const scramble = useCallback(() => {
    if (!spanRef.current) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    let iteration = 0;
    const len = text.length;
    const tick = () => {
      if (!spanRef.current) return;
      spanRef.current.textContent = text
        .split("")
        .map((char, i) => {
          if (char === " " || char === "—") return char;
          if (i < iteration) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");
      if (iteration < len) {
        iteration += 0.45;
        rafRef.current = requestAnimationFrame(tick);
      } else {
        spanRef.current.textContent = text;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [text]);

  const reset = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (spanRef.current) spanRef.current.textContent = text;
  }, [text]);

  return { spanRef, scramble, reset };
}

// Arrow icon used in the box
function ArrowIcon({ color }: { color: string }) {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
      <path
        d="M2.5 10.5L10.5 2.5M10.5 2.5H4.5M10.5 2.5V8.5"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type Variant = "outline" | "solid" | "ghost" | "text";
type Size = "sm" | "md" | "lg";

interface GlitchButtonProps {
  children: string;
  onClick?: () => void;
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  disabled?: boolean;
  className?: string;
}

type TokenSet = {
  bg: string; bgHover: string;
  border: string; borderHover: string;
  color: string; colorHover: string;
  arrowBoxBg: string; arrowBoxBgHover: string;
  arrowColor: string;
};

// Non-solid variants use CSS vars (always correct)
const STATIC_TOKENS: Record<Exclude<Variant, "solid">, TokenSet> = {
  outline: {
    bg: "var(--bg-input)",
    bgHover: "rgba(79,156,249,0.06)",
    border: "1px solid var(--border-nav)",
    borderHover: "1px solid rgba(79,156,249,0.5)",
    color: "var(--text-primary)",
    colorHover: "var(--text-primary)",
    arrowBoxBg: "rgba(79,156,249,0.06)",
    arrowBoxBgHover: "rgba(79,156,249,0.12)",
    arrowColor: "var(--text-secondary)",
  },
  ghost: {
    bg: "transparent",
    bgHover: "var(--bg-input)",
    border: "1px solid var(--border-card-alt)",
    borderHover: "1px solid var(--border-nav)",
    color: "var(--text-secondary)",
    colorHover: "var(--text-primary)",
    arrowBoxBg: "var(--bg-input)",
    arrowBoxBgHover: "var(--border-subtle)",
    arrowColor: "var(--text-secondary)",
  },
  text: {
    bg: "transparent",
    bgHover: "transparent",
    border: "1px solid transparent",
    borderHover: "1px solid transparent",
    color: "var(--text-secondary)",
    colorHover: "var(--text-primary)",
    arrowBoxBg: "transparent",
    arrowBoxBgHover: "transparent",
    arrowColor: "var(--text-muted)",
  },
};

const TEXT_PADDING: Record<Size, string> = {
  sm: "8px 14px",
  md: "11px 20px",
  lg: "14px 26px",
};

const ARROW_SIZE: Record<Size, string> = {
  sm: "34px",
  md: "40px",
  lg: "48px",
};

const FONT_SIZE: Record<Size, string> = {
  sm: "13px",
  md: "14px",
  lg: "16px",
};

export default function GlitchButton({
  children,
  onClick,
  variant = "outline",
  size = "md",
  arrow = false,
  disabled = false,
  className = "",
}: GlitchButtonProps) {
  const { spanRef, scramble, reset } = useTextScramble(children);
  const [hovered, setHovered] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Solid tokens depend on the live theme so the button is always legible
  const solidTokens: TokenSet = isDark
    ? {
        bg: "rgba(255,255,255,0.95)",
        bgHover: "#ffffff",
        border: "1px solid rgba(255,255,255,0.15)",
        borderHover: "1px solid rgba(255,255,255,0.3)",
        color: "#060c28",
        colorHover: "#060c28",
        arrowBoxBg: "rgba(6,12,40,0.12)",
        arrowBoxBgHover: "rgba(6,12,40,0.2)",
        arrowColor: "#060c28",
      }
    : {
        bg: "rgba(10,15,46,0.92)",
        bgHover: "#0a0f2e",
        border: "1px solid rgba(10,15,46,0.2)",
        borderHover: "1px solid rgba(10,15,46,0.4)",
        color: "#ffffff",
        colorHover: "#ffffff",
        arrowBoxBg: "rgba(255,255,255,0.1)",
        arrowBoxBgHover: "rgba(255,255,255,0.18)",
        arrowColor: "#ffffff",
      };

  const t: TokenSet = variant === "solid" ? solidTokens : STATIC_TOKENS[variant];

  const handleEnter = () => {
    if (disabled) return;
    setHovered(true);
    scramble();
  };
  const handleLeave = () => {
    if (disabled) return;
    setHovered(false);
    reset();
  };

  const bg = hovered ? t.bgHover : t.bg;
  const border = hovered ? t.borderHover : t.border;
  const color = hovered ? t.colorHover : t.color;
  const arrowBoxBg = hovered ? t.arrowBoxBgHover : t.arrowBoxBg;

  return (
    <motion.button
      onHoverStart={handleEnter}
      onHoverEnd={handleLeave}
      onClick={!disabled ? onClick : undefined}
      whileTap={disabled ? {} : { scale: 0.97 }}
      className={`inline-flex items-center overflow-hidden rounded-md select-none transition-colors duration-200 ${
        disabled ? "cursor-not-allowed opacity-40" : "cursor-pointer"
      } ${className}`}
      style={{ background: bg, border, fontSize: FONT_SIZE[size], fontFamily: "var(--font-geist-sans), Inter, sans-serif" }}
    >
      {/* Text */}
      <span
        className="font-medium tracking-wide transition-colors duration-200"
        style={{ padding: TEXT_PADDING[size], color }}
      >
        <span ref={spanRef}>{children}</span>
      </span>

      {/* Arrow box */}
      {arrow && (
        <>
          <span
            className="flex items-center justify-center self-stretch transition-all duration-200"
            style={{
              width: ARROW_SIZE[size],
              background: arrowBoxBg,
            }}
          >
            <motion.span
              animate={{ x: hovered ? 1 : 0, y: hovered ? -1 : 0 }}
              transition={{ duration: 0.2 }}
              className="flex"
            >
              <ArrowIcon color={variant === "solid" ? t.arrowColor : (hovered ? "rgba(255,255,255,0.9)" : t.arrowColor)} />
            </motion.span>
          </span>
        </>
      )}
    </motion.button>
  );
}
