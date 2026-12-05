"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title1: string;
  title2: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title1,
  title2,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const isCenter = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      <div
        className={`mb-4 flex items-center gap-3 ${isCenter ? "justify-center" : ""}`}
      >
        <span className="h-[2px] w-8 bg-gradient-to-r from-[#38bdf8] to-[#14f1ff]" />
        <span className="font-mono text-xs font-medium uppercase tracking-[0.26em] text-[#14f1ff]">
          {eyebrow}
        </span>
        {isCenter && (
          <span className="h-[2px] w-8 bg-gradient-to-r from-[#14f1ff] to-[#38bdf8]" />
        )}
      </div>

      <h2 className="font-display text-[clamp(2rem,4vw,3.25rem)] font-bold uppercase leading-[1.04] tracking-tight text-white">
        <span className="">{title1}</span> {" "}
        <span className="mt-1 bg-gradient-to-r from-[#e0f2fe] via-[#38bdf8] to-[#14f1ff] bg-clip-text text-transparent">
          {title2}
        </span>
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-relaxed text-[#94a3b8] md:text-base">
          {description}
        </p>
      )}
    </motion.div>
  );
}
