"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { TestimonialData } from "@/types/template.type";

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackARef = useRef<HTMLDivElement>(null);
  const trackBRef = useRef<HTMLDivElement>(null);
  const tweenARef = useRef<gsap.core.Tween | null>(null);
  const tweenBRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();
    if (reduce) return;

    const ctx = gsap.context(() => {
      if (trackARef.current) {
        tweenARef.current = gsap.to(trackARef.current, {
          xPercent: -50,
          duration: 36,
          repeat: -1,
          ease: "none",
        });
      }

      if (trackBRef.current) {
        gsap.set(trackBRef.current, { xPercent: -50 });
        tweenBRef.current = gsap.to(trackBRef.current, {
          xPercent: 0,
          duration: 40,
          repeat: -1,
          ease: "none",
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const rowA = [...TestimonialData.items, ...TestimonialData.items];
  const rowB = [
    ...TestimonialData.items.slice().reverse(),
    ...TestimonialData.items.slice().reverse(),
  ];

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative overflow-hidden border-y border-white/10 bg-[#070b24] py-24 text-white lg:py-32"
    >
      <Container>
        <SectionHeader
          align="center"
          eyebrow={TestimonialData.eyebrow}
          title1={TestimonialData.title1}
          title2={TestimonialData.title2}
          description={TestimonialData.description}
        />
      </Container>

      <div className="mt-14 space-y-6">
        <div
          className="overflow-hidden"
          onMouseEnter={() => tweenARef.current?.pause()}
          onMouseLeave={() => tweenARef.current?.play()}
        >
          <div ref={trackARef} className="flex w-max gap-5 px-3">
            {rowA.map((item, idx) => (
              <motion.article
                key={`a-${item.id}-${idx}`}
                whileHover={{ y: -4, borderColor: "rgba(20, 241, 255, 0.6)" }}
                className="w-[340px] shrink-0 rounded-2xl border border-[#38bdf8]/25 bg-[#091124]/95 p-6 shadow-xl sm:w-[400px]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#14f1ff]">
                    {item.handle}
                  </span>
                  <div className="flex items-center gap-1 text-[#fbbf24]">
                    {Array.from({ length: item.rating }).map((_, s) => (
                      <Star key={s} className="size-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#cbd5e1]">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="font-display text-base font-bold text-white">
                    {item.name}
                  </p>
                  <p className="font-mono text-[11px] text-[#94a3b8]">{item.role}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div
          className="overflow-hidden"
          onMouseEnter={() => tweenBRef.current?.pause()}
          onMouseLeave={() => tweenBRef.current?.play()}
        >
          <div ref={trackBRef} className="flex w-max gap-5 px-3">
            {rowB.map((item, idx) => (
              <motion.article
                key={`b-${item.id}-${idx}`}
                whileHover={{ y: -4, borderColor: "rgba(56, 189, 248, 0.6)" }}
                className="w-[340px] shrink-0 rounded-2xl border border-[#38bdf8]/25 bg-[#0b152c]/90 p-6 shadow-xl sm:w-[400px]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#38bdf8]">
                    {item.handle}
                  </span>
                  <div className="flex items-center gap-1 text-[#fbbf24]">
                    {Array.from({ length: item.rating }).map((_, s) => (
                      <Star key={s} className="size-3.5 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#cbd5e1]">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <p className="font-display text-base font-bold text-white">
                    {item.name}
                  </p>
                  <p className="font-mono text-[11px] text-[#94a3b8]">{item.role}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
