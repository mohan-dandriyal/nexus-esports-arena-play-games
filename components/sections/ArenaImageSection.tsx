"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { getGsap } from "@/lib/gsap";

type ArenaSection = {
  id: string;
  eyebrow: string;
  title1: string;
  title2: string;
  cards: { title: string; detail: string; image: string }[];
  action?: { label: string; href: string };
};

export default function ArenaImageSection({ content }: { content: ArenaSection }) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!section.current) return;
    const { gsap } = getGsap();
    const media = gsap.matchMedia(section.current);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-arena-card]", {
        opacity: 0,
        y: 32,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: section.current, start: "top 82%", once: true },
      });
    });

    return () => media.revert();
  }, []);

  return (
    <section id={content.id} ref={section} aria-label={`${content.title1} ${content.title2}`} className="border-t border-white/10 bg-[#070b24] py-24 text-white lg:py-32">
      <Container>
        <SectionHeader align="center" eyebrow={content.eyebrow} title1={content.title1} title2={content.title2} />
        <div className={`mt-10 grid gap-5 sm:grid-cols-2 ${content.cards.length === 3 ? "lg:grid-cols-3" : "mx-auto max-w-4xl"}`}>
          {content.cards.map((card) => (
            <article data-arena-card key={card.title} className="group overflow-hidden rounded-2xl border border-[#38bdf8]/25 bg-[#091124] transition-colors hover:border-[#14f1ff]/60">
              <div className="relative aspect-video overflow-hidden">
                <Image src={card.image} alt="" fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 450px" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-bold">{card.title}</h3>
                <p className="mt-1 text-sm text-[#94a3b8]">{card.detail}</p>
              </div>
            </article>
          ))}
        </div>
        {content.action && (
          <div className="mt-7 text-center">
            <a href={content.action.href} className="inline-flex rounded-full border border-[#14f1ff]/45 px-5 py-2.5 text-sm font-bold text-[#14f1ff] transition-colors hover:bg-[#14f1ff] hover:text-[#060916]">
              {content.action.label}
            </a>
          </div>
        )}
      </Container>
    </section>
  );
}
