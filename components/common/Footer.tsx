"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Check } from "lucide-react";

import Brand from "@/components/common/Brand";
import Container from "@/components/common/Container";
import { BrandData, FooterData } from "@/types/template.type";

export default function Footer() {
  const [vipEmail, setVipEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const handleVipSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!vipEmail.trim()) return;
    setJoined(true);
    setVipEmail("");
  };

  return (
    <footer className="relative border-t border-[#38bdf8]/25 bg-[#040712] pt-16 pb-10 text-white">
      <Container>
        <div className="grid gap-10 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Brand />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94a3b8]">
              {FooterData.description}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#34d399]/30 bg-[#34d399]/10 px-3 py-1 font-mono text-[11px] text-[#6ee7b7]">
              ● {BrandData.hours}
            </div>
          </div>

          <div className="sm:col-span-1 lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#14f1ff]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94a3b8]">
              {FooterData.quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-1 lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#14f1ff]">
              Play Zones
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94a3b8]">
              {FooterData.zoneLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#38bdf8]">
              Friday LAN &amp; Tournament Drops
            </h3>
            <p className="mt-3 text-sm text-[#94a3b8]">
              Get weekly bracket invites, tournament rulesets, and early bootcamp booking windows.
            </p>
            <form onSubmit={handleVipSubmit} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={vipEmail}
                onChange={(e) => setVipEmail(e.target.value)}
                placeholder="Enter email for bracket alerts"
                className="min-w-0 flex-1 rounded-full border border-white/15 bg-[#091124] px-4 py-2.5 text-sm text-white placeholder-[#64748b] focus:border-[#14f1ff] focus:outline-none"
              />
              <motion.button
                type="submit"
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center rounded-full bg-[#14f1ff] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#060916]"
              >
                {joined ? <Check className="size-4" /> : "Join"}
              </motion.button>
            </form>
            {joined && (
              <p className="mt-2 font-mono text-xs text-[#34d399]">
                ✓ You&apos;re on the Friday LAN VIP list.
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="font-mono text-xs text-[#64748b]">{FooterData.copyright}</p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/35 bg-[#091124] px-4 py-1.5 font-mono text-xs text-[#cbd5e1] transition hover:border-[#14f1ff] hover:text-white"
          >
            Back To Top
            <ArrowUp className="size-3.5 text-[#14f1ff]" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
