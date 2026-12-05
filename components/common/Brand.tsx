"use client";

import { motion } from "framer-motion";
import { BrandData } from "@/types/template.type";

interface BrandProps {
  className?: string;
  linkTo?: string;
}

export default function Brand({ className = "", linkTo = "#home" }: BrandProps) {
  return (
    <a
      href={linkTo}
      aria-label={`${BrandData.name} ${BrandData.subName}`}
      className={`group inline-flex items-center gap-3 select-none ${className}`}
    >
      <motion.div
        whileHover={{ rotate: 90, scale: 1.05 }}
        transition={{ type: "spring", stiffness: 320, damping: 20 }}
        className="relative flex size-10 items-center justify-center rounded-xl border border-[#a855f7]/40 bg-gradient-to-br from-[#1b0f35] to-[#0b0617] shadow-[0_0_20px_rgba(168,85,247,0.28)]"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="size-6"
          aria-hidden="true"
        >
          <path
            d="M16 3L27.5 9.5V22.5L16 29L4.5 22.5V9.5L16 3Z"
            stroke="url(#nexusGrad)"
            strokeWidth="2"
          />
          <path
            d="M11 20V12L21 20V12"
            stroke="#22d3ee"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="nexusGrad" x1="4.5" y1="3" x2="27.5" y2="29" gradientUnits="userSpaceOnUse">
              <stop stopColor="#c084fc" />
              <stop offset="1" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      <div className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-[0.18em] text-white transition-colors group-hover:text-[#e9d5ff]">
          {BrandData.name}
        </span>
        <span className="font-mono text-[10px] tracking-[0.26em] text-[#22d3ee]">
          {BrandData.subName}
        </span>
      </div>
    </a>
  );
}
