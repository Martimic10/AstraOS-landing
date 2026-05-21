"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import GlitchButton from "./GlitchButton";
import AppleDownloadButton from "./AppleDownloadButton";
import { useTheme } from "@/contexts/ThemeContext";

function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Generate stars
    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.75,
      r: Math.random() * 1.1 + 0.2,
      opacity: Math.random() * 0.6 + 0.15,
      twinkleSpeed: Math.random() * 0.015 + 0.005,
      twinkleOffset: Math.random() * Math.PI * 2,
    }));

    let frame = 0;
    let raf: number;

    const draw = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const horizon = canvas.height * 0.62;
      const vp = { x: canvas.width / 2, y: horizon };

      // Perspective grid — dark mode only
      if (isDark) {
        ctx.strokeStyle = "rgba(79,156,249,0.07)";
        ctx.lineWidth = 0.8;
        for (let i = 0; i <= 14; i++) {
          ctx.beginPath();
          ctx.moveTo(vp.x, vp.y);
          ctx.lineTo((i / 14) * canvas.width, canvas.height);
          ctx.stroke();
        }
        for (let j = 1; j <= 10; j++) {
          const t = Math.pow(j / 10, 1.8);
          const y = horizon + t * (canvas.height - horizon);
          const spread = (y - horizon) / (canvas.height - horizon);
          ctx.beginPath();
          ctx.moveTo(vp.x - spread * canvas.width * 0.525, y);
          ctx.lineTo(vp.x + spread * canvas.width * 0.525, y);
          ctx.stroke();
        }
      }

      // Fade horizon area — dark mode only
      if (isDark) {
        const fadeGrad = ctx.createLinearGradient(0, horizon - 60, 0, horizon + 30);
        fadeGrad.addColorStop(0, "transparent");
        fadeGrad.addColorStop(0.5, "rgba(0,0,15,0.5)");
        fadeGrad.addColorStop(1, "transparent");
        ctx.fillStyle = fadeGrad;
        ctx.fillRect(0, horizon - 60, canvas.width, 90);
      }

      // Stars (only above horizon)
      stars.forEach((s) => {
        const twinkle =
          s.opacity +
          Math.sin(frame * s.twinkleSpeed + s.twinkleOffset) * 0.2;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        const starColor = isDark
          ? `rgba(200,220,255,${Math.max(0, Math.min(1, twinkle))})`
          : `rgba(30,58,138,${Math.max(0, Math.min(0.5, twinkle * 0.7))})`;
        ctx.fillStyle = starColor;
        ctx.fill();
      });

      frame++;
      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [isDark]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.9 }}
    />
  );
}

export default function HeroSection() {
  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
  };

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{
          background: "radial-gradient(ellipse 100% 60% at 50% 0%, rgba(79,156,249,0.12) 0%, var(--bg-page) 60%)",
        }}
      />

      {/* Star field + perspective grid */}
      <StarField />

      {/* Soft center glow behind text */}
      <motion.div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-80 rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse, rgba(59,130,246,0.10) 0%, rgba(139,92,246,0.06) 50%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium text-blue-300"
            style={{
              background: "rgba(79,156,249,0.08)",
              border: "1px solid rgba(79,156,249,0.2)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Early Access Launching Soon
          </div>
        </motion.div>

        {/* H1 */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[1.05] mb-6"
        >
          <span className="gradient-text glow-text">Your AI</span>
          <br />
          <span style={{ color: "var(--text-primary)" }}>operating system.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
          style={{ color: "var(--text-secondary)" }}
        >
          Control your entire computer with voice, natural language, and intelligent
          AI agents that execute real work for you.
        </motion.p>

        {/* Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <AppleDownloadButton size="md" />

          <GlitchButton
            onClick={() => scrollTo("demo")}
            variant="outline"
            size="md"
            arrow
          >
            Watch Demo
          </GlitchButton>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          variants={itemVariants}
          className="absolute -bottom-30 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
            style={{ border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <div className="w-1 h-2 rounded-full bg-white/30" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
