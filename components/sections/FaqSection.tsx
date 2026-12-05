"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Terminal } from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { FaqData } from "@/types/template.type";

export default function FaqSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openId, setOpenId] = useState<string | null>(FaqData.items[0].id);

  const filteredFaqs =
    selectedCategory === "All"
      ? FaqData.items
      : FaqData.items.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="faq"
      className="relative bg-[#060916] py-24 text-white lg:py-32"
    >
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <SectionHeader
              eyebrow={FaqData.eyebrow}
              title1={FaqData.title1}
              title2={FaqData.title2}
              description={FaqData.description}
            />

            <div className="mt-8 flex flex-wrap gap-2">
              {FaqData.categories.map((cat) => {
                const active = cat === selectedCategory;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      const firstMatch =
                        cat === "All"
                          ? FaqData.items[0]
                          : FaqData.items.find((f) => f.category === cat);
                      setOpenId(firstMatch?.id ?? null);
                    }}
                    className={`relative rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition ${
                      active
                        ? "font-bold text-[#060916]"
                        : "border border-[#38bdf8]/25 text-[#94a3b8] hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="faq-cat-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#14f1ff]"
                      />
                    )}
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 rounded-2xl border border-[#38bdf8]/25 bg-[#091124]/90 p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-[#14f1ff]">
                <Terminal className="size-4" />
                <span>TOURNAMENT &amp; ARENA MARSHALS</span>
              </div>
              <p className="mt-2 text-sm text-[#94a3b8]">
                Hosting a private collegiate scrim, FGC bracket, or 30-player LAN event? Reserve your bootcamp or contact our event marshals below.
              </p>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            <AnimatePresence mode="popLayout">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openId === faq.id;
                return (
                  <motion.div
                    key={faq.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className={`overflow-hidden rounded-2xl border transition-colors ${
                      isOpen
                        ? "border-[#14f1ff]/55 bg-[#0b152c]"
                        : "border-[#38bdf8]/20 bg-[#091124]/85 hover:border-[#38bdf8]/45"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left md:p-6"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs text-[#14f1ff]">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-lg font-bold text-white md:text-xl">
                          {faq.question}
                        </span>
                      </div>

                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#38bdf8]/30 bg-[#060916] text-[#14f1ff]"
                      >
                        <Plus className="size-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-white/10 px-5 pb-6 pt-4 text-sm leading-relaxed text-[#cbd5e1] md:px-6 md:pl-14">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
