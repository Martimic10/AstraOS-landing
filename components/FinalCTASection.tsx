"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import AppleDownloadButton from "./AppleDownloadButton";

function MiniStarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.85,
      r: Math.random() * 1.0 + 0.2,
      opacity: Math.random() * 0.5 + 0.1,
      speed: Math.random() * 0.012 + 0.004,
      offset: Math.random() * Math.PI * 2,
    }));

    let frame = 0;
    let raf: number;

    const draw = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Perspective grid
      const horizon = canvas.height * 0.65;
      const vp = { x: canvas.width / 2, y: horizon };
      ctx.strokeStyle = "rgba(79,156,249,0.06)";
      ctx.lineWidth = 0.8;

      for (let i = 0; i <= 12; i++) {
        const baseX = (i / 12) * canvas.width;
        ctx.beginPath();
        ctx.moveTo(vp.x, vp.y);
        ctx.lineTo(baseX, canvas.height);
        ctx.stroke();
      }
      for (let j = 1; j <= 8; j++) {
        const t = Math.pow(j / 8, 1.8);
        const y = horizon + t * (canvas.height - horizon);
        const spread = (y - horizon) / (canvas.height - horizon);
        ctx.beginPath();
        ctx.moveTo(vp.x - spread * canvas.width * 0.55, y);
        ctx.lineTo(vp.x + spread * canvas.width * 0.55, y);
        ctx.stroke();
      }

      // Stars
      stars.forEach((s) => {
        const twinkle = s.opacity + Math.sin(frame * s.speed + s.offset) * 0.18;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,220,255,${Math.max(0, Math.min(1, twinkle))})`;
        ctx.fill();
      });

      frame++;
      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none rounded-2xl"
    />
  );
}

export default function FinalCTASection() {
  return (
    <section id="waitlist" className="relative py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative rounded-2xl overflow-hidden px-8 sm:px-16 py-20 sm:py-24 flex flex-col items-center text-center"
          style={{
            background: "radial-gradient(ellipse 100% 80% at 50% 0%, rgba(10,20,70,0.95) 0%, rgba(4,7,22,0.98) 100%)",
            border: "1px solid rgba(79,156,249,0.15)",
            boxShadow: "0 0 0 1px rgba(79,156,249,0.05), 0 60px 120px rgba(0,0,0,0.6)",
          }}
        >
          {/* Star field background */}
          <MiniStarField />

          {/* Glow orb */}
          <motion.div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-64 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse, rgba(59,130,246,0.12) 0%, rgba(139,92,246,0.06) 50%, transparent 70%)",
              filter: "blur(30px)",
            }}
            animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.05, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Top edge glow line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg, transparent, rgba(79,156,249,0.5), transparent)" }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono text-orange-300 mb-8"
              style={{
                background: "rgba(249,115,22,0.08)",
                border: "1px solid rgba(249,115,22,0.2)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
              Limited founding access available
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight leading-tight mb-5"
            >
              <span className="" style={{color:"var(--text-primary)"}}>Your computer should</span>
              <br />
              <span className="gradient-text glow-text">work for you.</span>
            </motion.h2>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.28, duration: 0.6 }}
              className="text-base sm:text-lg max-w-xl leading-relaxed mb-10" style={{color:"var(--text-secondary)"}}
            >
              AstraOS transforms your desktop into an intelligent system that understands
              your intent and executes it — so you can focus on what matters.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.36, duration: 0.6 }}
              className="flex flex-col sm:flex-row items-center gap-3"
            >
              <AppleDownloadButton size="lg" />
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs font-mono" style={{color:"var(--text-muted)"}}
            >
              {["No credit card required", "Privacy-first architecture", "Cancel anytime"].map((t) => (
                <span key={t} className="flex items-center gap-1.5">
                  <span>✓</span> {t}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
