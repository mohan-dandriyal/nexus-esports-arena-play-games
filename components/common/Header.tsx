"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Zap } from "lucide-react";

import Brand from "@/components/common/Brand";
import Container from "@/components/common/Container";
import { HeaderData } from "@/types/template.type";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = HeaderData.navLinks
        .map((link) => {
          const el = document.getElementById(link.id);
          if (!el) return null;
          const rect = el.getBoundingClientRect();
          return { id: link.id, top: rect.top };
        })
        .filter((item): item is { id: string; top: number } => item !== null);

      const current = offsets.reduce(
        (acc, item) => (item.top <= 160 ? item.id : acc),
        "home"
      );
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 pt-3 transition-all duration-300">
      <Container>
        <div
          className={`flex items-center justify-between gap-4 rounded-2xl border px-4 py-2.5 transition-all duration-300 md:px-6 ${
            scrolled
              ? "border-[#38bdf8]/30 bg-[#06091a]/90 shadow-[0_12px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl"
              : "border-white/10 bg-[#070b22]/60 backdrop-blur-md"
          }`}
        >
          <Brand />

          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {HeaderData.navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setActiveId(item.id)}
                  className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    isActive ? "text-[#060916]" : "text-[#cbd5e1] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-[#14f1ff] shadow-[0_0_18px_rgba(20,241,255,0.4)]"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <motion.a
              href={HeaderData.ctaHref}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="hidden items-center gap-2 rounded-full bg-[#14f1ff] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#060916] shadow-[0_0_20px_rgba(20,241,255,0.38)] transition hover:bg-[#5ef7ff] sm:inline-flex"
            >
              <Zap className="size-3.5" />
              {HeaderData.ctaText}
            </motion.a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex size-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-[#14f1ff]/60 lg:hidden"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-2 w-[90vw] max-w-lg rounded-2xl border border-[#38bdf8]/35 bg-[#070d1d]/95 p-5 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-1.5">
              {HeaderData.navLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold uppercase tracking-wider transition ${
                    activeId === item.id
                      ? "bg-[#14f1ff] text-[#060916]"
                      : "text-[#cbd5e1] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={HeaderData.ctaHref}
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#14f1ff] px-4 py-3 text-xs font-bold uppercase tracking-widest text-[#060916]"
              >
                <Zap className="size-4" />
                {HeaderData.ctaText}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
