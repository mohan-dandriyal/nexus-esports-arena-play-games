"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

import Container from "@/components/common/Container";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { AboutData } from "@/types/template.type";

const cardTransforms = [
  { x: -72, y: 12, rotate: -11, z: 10 },
  { x: 74, y: 8, rotate: 9, z: 20 },
  { x: 0, y: 58, rotate: -2, z: 30 },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [frontIndex, setFrontIndex] = useState(2);

  useEffect(() => {
    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduce) return;

      // GSAP ScrollTrigger numeric counters
      const counters = gsap.utils.toArray<HTMLElement>(".about-inline-counter");
      counters.forEach((el) => {
        const target = Number(el.dataset.target ?? "0");
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toString();
          },
        });
      });

      // Stats strip entrance (keep opacity visible if already in viewport)
      gsap.from(".about-stat-item", {
        y: 18,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".about-stats-strip",
          start: "top 90%",
          once: true,
        },
      });

      // Right copy entrance
      gsap.from(".about-copy-stagger", {
        y: 20,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".about-copy-col",
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#060921] via-[#070b29] to-[#07040f] pt-14 pb-24 text-white lg:pt-16 lg:pb-32"
    >
      {/* Decorative Concentric Cyan Rings at Bottom Right (matching reference) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 flex size-[280px] items-center justify-center rounded-full border-[14px] border-[#0b3a63]/55 md:size-[340px]"
      >
        <div className="size-[190px] rounded-full border-[14px] border-[#0d4d7f]/45 md:size-[230px]" />
      </div>

      <Container className="relative z-10">
        {/* Top Inline Stats Bar with Diagonal Slash Dividers */}
        <div className="about-stats-strip grid grid-cols-2 gap-y-6 pb-16 md:flex md:items-center md:justify-between md:gap-4 lg:pb-24">
          {AboutData.stats.map((stat, idx) => (
            <div key={stat.id} className="contents">
              <div className="about-stat-item flex items-center gap-3.5">
                <span className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                  <span className="about-inline-counter" data-target={stat.value}>
                    {stat.value}
                  </span>
                  <span>{stat.suffix}</span>
                </span>
                <div className="text-xs leading-tight text-[#b7b6d6]">
                  <span className="block">{stat.labelLine1}</span>
                  <span className="block">{stat.labelLine2}</span>
                </div>
              </div>

              {idx < AboutData.stats.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden h-9 w-[2px] rotate-[24deg] bg-[#2a396c] md:block"
                />
              )}
            </div>
          ))}
        </div>

        {/* Main Split: Left Overlapping Tilted Cards + Right Editorial Copy */}
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Left Column: 3 Overlapping Tilted Gaming Card Frames */}
          <div className="relative mx-auto flex h-[390px] w-full max-w-[440px] items-center justify-center sm:h-[430px] lg:col-span-6">
            {/* 3 Angled Cyan Slashes behind top-left card */}
            <div
              aria-hidden="true"
              className="absolute left-3 top-14 z-0 flex gap-2 sm:left-6"
            >
              {[0, 1, 2].map((slash) => (
                <span
                  key={slash}
                  className="block h-8 w-3.5 -skew-x-[24deg] rounded-[2px] bg-gradient-to-b from-[#14f1ff] to-[#0e7490] opacity-85 shadow-[0_0_16px_rgba(20,241,255,0.4)]"
                />
              ))}
            </div>

            {AboutData.stackedCards.map((card, idx) => {
              const isFront = idx === frontIndex;
              const slotIndex =
                idx === frontIndex ? 2 : idx < frontIndex ? 0 : 1;
              const pose = cardTransforms[slotIndex];

              return (
                <motion.button
                  key={card.id}
                  type="button"
                  onClick={() => setFrontIndex(idx)}
                  animate={{
                    x: pose.x,
                    y: pose.y,
                    rotate: pose.rotate,
                    scale: isFront ? 1.04 : 0.94,
                    zIndex: pose.z,
                  }}
                  whileHover={{
                    y: pose.y - 10,
                    scale: isFront ? 1.07 : 0.98,
                  }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className={`absolute w-[185px] overflow-hidden rounded-2xl border bg-[#0d102b] p-2.5 text-left shadow-[0_22px_50px_rgba(0,0,0,0.75)] transition-colors sm:w-[215px] ${
                    isFront
                      ? "border-[#14f1ff]/65 shadow-[0_24px_60px_rgba(20,241,255,0.22)]"
                      : "border-[#a855f7]/35 hover:border-[#14f1ff]/50"
                  }`}
                >
                  <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-[#07040f]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      unoptimized={card.image.endsWith(".svg")}
                      sizes="220px"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-3 px-1 pb-1">
                    <p className="truncate font-display text-sm font-bold text-white">
                      {card.title}
                    </p>
                    <p className="truncate font-mono text-[10px] text-[#9b9ac2]">
                      {card.meta}
                    </p>
                    <div className="mt-2 flex items-center justify-between font-mono text-[11px]">
                      <span className="font-semibold text-[#14f1ff]">
                        {card.price}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#c9c7e4]">
                        <Heart className="size-3 fill-[#e879f9] text-[#e879f9]" />
                        {card.likes}
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Column: Clean Editorial Text + Pill CTA */}
          <div className="about-copy-col lg:col-span-6">
            <h2 className="about-copy-stagger font-display text-[clamp(2rem,3.8vw,3rem)] font-bold leading-tight text-white">
              {AboutData.heading}
            </h2>

            <p className="about-copy-stagger mt-6 text-sm leading-relaxed text-[#c9c7e4] md:text-[15px]">
              &ldquo;{AboutData.paragraph1}&rdquo;
            </p>

            <p className="about-copy-stagger mt-5 text-sm leading-relaxed text-[#c9c7e4] md:text-[15px]">
              &ldquo;{AboutData.paragraph2}&rdquo;
            </p>

            <p className="about-copy-stagger mt-5 font-mono text-xs uppercase tracking-widest text-[#14f1ff]">
              {AboutData.footnote}
            </p>

            <div className="about-copy-stagger mt-7">
              <motion.a
                href={AboutData.ctaHref}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#14f1ff] px-8 text-sm font-bold tracking-wide text-[#06091e] shadow-[0_0_26px_rgba(20,241,255,0.45)] transition hover:bg-[#5ef7ff]"
              >
                {AboutData.ctaLabel}
              </motion.a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
