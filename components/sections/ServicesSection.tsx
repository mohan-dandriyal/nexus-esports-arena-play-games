"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Autoplay, Keyboard, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";

import "swiper/css";

import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";
import { ZonesData } from "@/types/template.type";

type ZoneItem = (typeof ZonesData.items)[number];

const emptySubscribe = () => () => {};

function ChamferedZoneCard({
  zone,
  isCenter,
}: {
  zone: ZoneItem;
  isCenter: boolean;
}) {
  const detailsId = useId();

  return (
    <div
      tabIndex={0}
      aria-describedby={detailsId}
      className={`group relative transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14f1ff] ${
        isCenter
          ? "z-20 scale-105 opacity-100"
          : "scale-[0.88] opacity-55 hover:opacity-100 focus-within:opacity-100"
      }`}
    >
      <div
        className={`relative transition-shadow duration-500 ${
          isCenter
            ? "drop-shadow-[0_0_26px_rgba(20,241,255,0.4)]"
            : "drop-shadow-[0_12px_28px_rgba(0,0,0,0.7)]"
        }`}
      >
        {/* Top Folder Tab Notch */}
        <div className="flex items-end">
          <div
            className="h-2.5 w-32 bg-gradient-to-r from-[#38bdf8] to-[#0ea5e9]"
            style={{ clipPath: "polygon(0 0, 88% 0, 100% 100%, 0 100%)" }}
          />
        </div>

        {/* Chamfered Outer Cyan Frame */}
        <div
          className="bg-gradient-to-b from-[#38bdf8] via-[#0ea5e9]/75 to-[#14f1ff]/90 p-[2px]"
          style={{
            clipPath: "polygon(0 0, 85% 0, 100% 11%, 100% 100%, 0 100%)",
          }}
        >
          <div
            className="relative flex flex-col bg-[#070d1d]"
            style={{
              clipPath: "polygon(0 0, 85% 0, 100% 11%, 100% 100%, 0 100%)",
            }}
          >
            {/* Chamfered Cyan Header Banner */}
            <div className="relative bg-gradient-to-r from-[#38bdf8] via-[#14f1ff] to-[#0284c7] px-4 py-2.5">
              <h3 className="font-display text-lg font-extrabold uppercase italic tracking-wide text-[#050b1a] md:text-xl">
                {zone.title}
              </h3>
            </div>

            {/* Artwork Container */}
            <div className="relative aspect-[3/3.7] w-full overflow-hidden bg-[#050814]">
              <Image
                src={zone.image}
                alt={zone.title}
                fill
                unoptimized={zone.image.endsWith(".svg")}
                sizes="(max-width: 768px) 75vw, 24vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050814]/85 via-transparent to-[#050814]/15" />

              <div
                id={detailsId}
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-0 overflow-hidden bg-linear-to-t from-[#050814]/90 via-[#050814]/75 to-[#050814]/45 transition-[height] duration-300 ease-out group-hover:h-full group-focus:h-full motion-reduce:transition-none"
              >
                <div className="absolute inset-x-0 bottom-11 px-4 pb-2 [text-shadow:0_1px_4px_#050814] sm:px-5">
                  <p className="max-w-[24ch] border-l-2 border-[#14f1ff] pl-3 font-display text-base font-bold leading-tight text-[#a5faff] xl:text-lg">
                    {zone.subtitle}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-white sm:text-sm">{zone.description}</p>
                </div>
              </div>

              {/* Bottom Tag & Rate */}
              <div className="absolute inset-x-3 bottom-3 z-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
                <span className="rounded bg-[#060916]/85 px-2 py-1 text-[#14f1ff] backdrop-blur-sm">
                  {zone.tag}
                </span>
                <span className="rounded bg-[#060916]/85 px-2 py-1 font-bold text-white backdrop-blur-sm">
                  {zone.rate}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (reduce) return;

      gsap.from(".zones-swiper-shell", {
        y: 28,
        duration: 0.75,
        ease: "power3.out",
        immediateRender: false,
        scrollTrigger: {
          trigger: ".zones-swiper-shell",
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    // Recalculate downstream ScrollTrigger positions once Swiper mounts
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [isClient]);

  return (
    <section
      id="zones"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#060916] py-24 text-white lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,241,255,0.1)_0%,rgba(6,9,22,0.96)_70%)]"
      />

      <Container className="relative z-10">
        <SectionHeader
          align="center"
          eyebrow={ZonesData.eyebrow}
          title1={ZonesData.title1}
          title2={ZonesData.title2}
          description={ZonesData.description}
        />
      </Container>

      {/* Full-Width Centered Chamfered Swiper Slider */}
      <div className="zones-swiper-shell relative z-10 mt-14">
        {/* Edge Gradient Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 bg-gradient-to-r from-[#060916] to-transparent md:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 bg-gradient-to-l from-[#060916] to-transparent md:w-28" />

        {/* Floating Side Prev / Next Buttons */}
        <button
          type="button"
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="Previous play zone"
          className="absolute left-3 top-1/2 z-30 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#38bdf8]/45 bg-[#070d1d]/90 text-[#14f1ff] shadow-lg backdrop-blur-md transition hover:border-[#14f1ff] hover:bg-[#14f1ff] hover:text-[#060916] md:left-6"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => swiperRef.current?.slideNext()}
          aria-label="Next play zone"
          className="absolute right-3 top-1/2 z-30 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#38bdf8]/45 bg-[#070d1d]/90 text-[#14f1ff] shadow-lg backdrop-blur-md transition hover:border-[#14f1ff] hover:bg-[#14f1ff] hover:text-[#060916] md:right-6"
        >
          <ChevronRight className="size-5" />
        </button>

        {isClient ? (
          <Swiper
            modules={[Navigation, Autoplay, Keyboard]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.realIndex);
            }}
            centeredSlides
            loop
            grabCursor
            keyboard={{ enabled: true }}
            autoplay={{
              delay: 4200,
              disableOnInteraction: true,
              pauseOnMouseEnter: true,
            }}
            speed={650}
            slidesPerView={1.45}
            spaceBetween={18}
            breakpoints={{
              640: { slidesPerView: 2.3, spaceBetween: 20 },
              1024: { slidesPerView: 3.6, spaceBetween: 24 },
              1280: { slidesPerView: 4.5, spaceBetween: 26 },
            }}
            className="zones-swiper !overflow-visible py-6"
          >
            {ZonesData.items.map((zone, idx) => {
              const isCenter = idx === activeIndex;
              return (
                <SwiperSlide key={zone.id} className="transition-all duration-500">
                  <ChamferedZoneCard
                    zone={zone}
                    isCenter={isCenter}
                  />
                </SwiperSlide>
              );
            })}
          </Swiper>
        ) : (
          <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-6 px-6 py-6 sm:grid-cols-3 lg:grid-cols-5">
            {ZonesData.items.slice(0, 5).map((zone, idx) => (
              <ChamferedZoneCard
                key={zone.id}
                zone={zone}
                isCenter={idx === 2}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
