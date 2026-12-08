"use client";

import { motion } from "framer-motion";

export function HeroBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Crisp architectural grid */}
      <div className="tech-grid-bg absolute inset-0 opacity-90" />

      {/* Radial vignette fade */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,transparent_25%,var(--background)_84%)]" />

      {/* Top-right deep corporate cobalt halo */}
      <motion.div
        animate={{
          scale: [1, 1.06, 1],
          opacity: [0.22, 0.34, 0.22],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-28 -right-20 h-[440px] w-[440px] rounded-full bg-gradient-to-br from-[#0A58CA]/25 via-[#1D6FE8]/15 to-transparent blur-3xl dark:from-blue-600/25 dark:via-blue-400/15"
      />

      {/* Bottom-left subtle ambient glow */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.14, 0.24, 0.14],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute -bottom-32 -left-24 h-[420px] w-[420px] rounded-full bg-gradient-to-tr from-[#084298]/20 via-[#0A58CA]/10 to-transparent blur-3xl"
      />

      {/* Executive geometric orbital rings */}
      <svg
        className="absolute right-[-6%] top-12 h-[560px] w-[560px] opacity-[0.16] dark:opacity-[0.24]"
        viewBox="0 0 600 600"
        fill="none"
      >
        <defs>
          <linearGradient id="visionOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#084298" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <motion.circle
          cx="300"
          cy="300"
          r="240"
          stroke="url(#visionOrbitGrad)"
          strokeWidth="1.2"
          strokeDasharray="8 10"
          animate={{ rotate: 360 }}
          transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "300px 300px" }}
        />
        <motion.circle
          cx="300"
          cy="300"
          r="175"
          stroke="url(#visionOrbitGrad)"
          strokeWidth="1.2"
          strokeDasharray="16 8"
          animate={{ rotate: -360 }}
          transition={{ duration: 46, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "300px 300px" }}
        />
        <circle cx="300" cy="300" r="105" stroke="url(#visionOrbitGrad)" strokeWidth="1" opacity="0.55" />
        <circle cx="300" cy="60" r="4.5" fill="#0A58CA" />
        <circle cx="475" cy="300" r="4" fill="#1D6FE8" />
        <circle cx="195" cy="442" r="4" fill="#084298" />
      </svg>

      {/* Subtle architectural nodes */}
      <motion.div
        animate={{ y: [0, -12, 0], opacity: [0.35, 0.7, 0.35] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-[14%] top-[28%] h-2 w-2 rounded-full bg-[#0A58CA] shadow-[0_0_12px_rgba(10,88,202,0.65)]"
      />
      <motion.div
        animate={{ y: [0, 14, 0], opacity: [0.3, 0.65, 0.3] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        className="absolute right-[22%] bottom-[22%] h-2 w-2 rounded-full bg-[#1D6FE8] shadow-[0_0_12px_rgba(29,111,232,0.65)]"
      />
    </div>
  );
}
