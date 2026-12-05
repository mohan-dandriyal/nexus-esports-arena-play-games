import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { GameNightData } from "@/types/template.type";

export default function GameNightSection() {
  return (
    <section id="game-night" className="scroll-mt-24 border-t border-white/10 bg-[#090e1b] py-20 text-white lg:py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow={GameNightData.eyebrow}
            title1={GameNightData.title1}
            title2={GameNightData.title2}
            description={GameNightData.description}
          />
          <a
            href="#reserve"
            className="inline-flex items-center gap-3 rounded-full border border-[#67e8f9]/55 px-5 py-3 text-sm font-semibold text-[#a5f3fc] transition-colors hover:bg-[#a5f3fc] hover:text-[#090e1b]"
          >
            Reserve a session
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr]">
          {GameNightData.experiences.map((experience, index) => (
            <article
              key={experience.id}
              className={index === 0
                ? "group relative isolate flex min-h-72 items-end overflow-hidden rounded-3xl border border-white/15 p-6 sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:p-8"
                : "group relative isolate flex min-h-52 items-end overflow-hidden rounded-3xl border border-white/15 p-6"}
            >
              <Image
                src={experience.image}
                alt=""
                fill
                sizes={index === 0 ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 640px) 45vw, 100vw"}
                className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-[#040812] via-[#040812]/80 to-[#040812]/10" />
              <div className="relative max-w-md border-l-2 border-[#67e8f9] pl-4">
                <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">
                  {experience.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#e2e8f0]">{experience.description}</p>
                <p className="mt-3 font-mono text-xs font-semibold text-[#a5f3fc]">{experience.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
