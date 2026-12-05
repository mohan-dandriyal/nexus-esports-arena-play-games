"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import Container from "@/components/common/Container";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { HeroData } from "@/types/template.type";

const glowBorders: Record<string, string> = {
  amber: "border-[#f59e0b]/45 shadow-[0_20px_50px_rgba(245,158,11,0.22)]",
  violet: "border-[#a855f7]/55 shadow-[0_20px_55px_rgba(168,85,247,0.3)]",
  cyan: "border-[#14f1ff]/50 shadow-[0_20px_55px_rgba(20,241,255,0.22)]",
};

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const { gsap } = getGsap();
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduce) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-copy-item", {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
      })
        .from(
          ".hero-float-card",
          {
            scale: 0.88,
            y: 36,
            opacity: 0,
            duration: 0.8,
            stagger: 0.14,
          },
          "-=0.5"
        )
        .from(
          ".hero-slash-accent",
          {
            x: -20,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
          },
          "-=0.45"
        );

      // Gentle continuous ambient float on the 3 rounded showcase squares
      gsap.to(".hero-float-card-0", {
        y: -10,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-float-card-1", {
        y: 10,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".hero-float-card-2", {
        y: -8,
        duration: 2.9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Scroll parallax drift
      gsap.to(".hero-collage-wrap", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const cards = HeroData.showcaseCards;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#230e70] via-[#100b3b] to-[#060921] pt-28 pb-16 text-white md:pt-32 md:pb-24"
    >
      {/* Subtle blended arena backdrop + horizon silhouette */}
      <div className="pointer-events-none absolute inset-0 -z-20">
        <Image
          src={HeroData.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-20 mix-blend-luminosity"
        />
      </div>

      {/* Atmospheric Horizon Silhouette SVG matching reference mood */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[55%] w-full opacity-55"
      >
        <path
          d="M0,260 L140,180 L280,235 L460,125 L640,215 L810,115 L990,220 L1160,145 L1320,210 L1440,165 L1440,420 L0,420 Z"
          fill="#06081e"
        />
      </svg>

      {/* Soft Ambient Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 -z-10 size-[420px] rounded-full bg-[#6d28d9]/35 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 -z-10 size-[400px] rounded-full bg-[#14f1ff]/14 blur-[140px]"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Stacked Bold Display Headline + Description + Pill CTA */}
          <div className="lg:col-span-6">
            <h1 className="hero-copy-item font-display text-[clamp(2.8rem,5.6vw,4.9rem)] font-bold uppercase leading-[0.98] tracking-tight text-white">
              {HeroData.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block">
                {HeroData.titleHighlightPrefix}{" "}
                <span className="text-[#14f1ff] drop-shadow-[0_0_24px_rgba(20,241,255,0.45)]">
                  {HeroData.titleHighlightWord}
                </span>
              </span>
            </h1>

            <p className="hero-copy-item mt-6 max-w-md text-sm leading-relaxed text-[#c9c7e4] md:text-base">
              &ldquo;{HeroData.description}&rdquo;
            </p>

            <div className="hero-copy-item mt-8">
              <motion.a
                href={HeroData.primaryCta.href}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex min-h-13 items-center justify-center rounded-full bg-[#14f1ff] px-9 text-sm font-bold tracking-wide text-[#06091e] shadow-[0_0_30px_rgba(20,241,255,0.45)] transition hover:bg-[#5ef7ff] hover:shadow-[0_0_40px_rgba(20,241,255,0.65)]"
              >
                {HeroData.primaryCta.label}
              </motion.a>
            </div>
          </div>

          {/* Right Column: Staggered 3 Rounded-Square Visual Cards + Cyan Slashes */}
          <div className="hero-collage-wrap relative mx-auto h-[410px] w-full max-w-[490px] sm:h-[460px] lg:col-span-6 lg:ml-auto">
            {/* 3 Angled Cyan Parallelogram Accents (///) */}
            <div
              aria-hidden="true"
              className="absolute left-4 top-20 z-20 flex gap-2 sm:left-8 sm:top-24"
            >
              {[0, 1, 2].map((slash) => (
                <span
                  key={slash}
                  className="hero-slash-accent block h-8 w-3.5 -skew-x-[24deg] rounded-[2px] bg-gradient-to-b from-[#14f1ff] to-[#0e7490] shadow-[0_0_16px_rgba(20,241,255,0.45)] sm:h-10 sm:w-4"
                />
              ))}
            </div>

            {/* Card 1: Top-Right Rounded Square */}
            <motion.a
              href="#zones"
              whileHover={{ scale: 1.05, rotate: 1 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              className={`hero-float-card hero-float-card-0 group absolute right-0 top-0 z-10 aspect-square w-[48%] overflow-hidden rounded-[28px] border bg-[#120b2d] ${
                glowBorders[cards[0].glow]
              }`}
            >
              <Image
                src={cards[0].image}
                alt={cards[0].title}
                fill
                unoptimized={cards[0].image.endsWith(".svg")}
                sizes="(max-width: 768px) 45vw, 240px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060921]/85 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4">
                <span className="block font-mono text-[10px] tracking-widest text-[#fbbf24]">
                  {cards[0].tag}
                </span>
                <span className="font-display text-sm font-bold text-white">
                  {cards[0].title}
                </span>
              </div>
            </motion.a>

            {/* Card 2: Middle-Left Rounded Square */}
            <motion.a
              href="#zones"
              whileHover={{ scale: 1.05, rotate: -1 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              className={`hero-float-card hero-float-card-1 group absolute left-0 top-[26%] z-20 aspect-square w-[48%] overflow-hidden rounded-[28px] border bg-[#120b2d] ${
                glowBorders[cards[1].glow]
              }`}
            >
              <Image
                src={cards[1].image}
                alt={cards[1].title}
                fill
                sizes="(max-width: 768px) 45vw, 240px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060921]/85 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4">
                <span className="block font-mono text-[10px] tracking-widest text-[#c084fc]">
                  {cards[1].tag}
                </span>
                <span className="font-display text-sm font-bold text-white">
                  {cards[1].title}
                </span>
              </div>
            </motion.a>

            {/* Card 3: Bottom-Right Rounded Square */}
            <motion.a
              href="#gallery"
              whileHover={{ scale: 1.05, rotate: 1 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              className={`hero-float-card hero-float-card-2 group absolute bottom-0 right-2 z-30 aspect-square w-[48%] overflow-hidden rounded-[28px] border bg-[#120b2d] ${
                glowBorders[cards[2].glow]
              }`}
            >
              <Image
                src={cards[2].image}
                alt={cards[2].title}
                fill
                sizes="(max-width: 768px) 45vw, 240px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060921]/85 via-transparent to-transparent" />
              <div className="absolute bottom-3.5 left-4 right-4">
                <span className="block font-mono text-[10px] tracking-widest text-[#14f1ff]">
                  {cards[2].tag}
                </span>
                <span className="font-display text-sm font-bold text-white">
                  {cards[2].title}
                </span>
              </div>
            </motion.a>
          </div>
        </div>
      </Container>

      {/* Signature Glowing Cyan Horizon Line with Left Node Dot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 flex w-[64%] items-center md:w-[58%]"
      >
        <span className="size-2.5 shrink-0 rounded-full bg-[#14f1ff] shadow-[0_0_14px_#14f1ff]" />
        <span className="h-[2px] w-full bg-gradient-to-r from-[#14f1ff] via-[#14f1ff]/75 to-[#14f1ff]/20" />
      </div>
    </section>
  );
}
