"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import { getGsap } from "@/lib/gsap";
import { GalleryData } from "@/types/template.type";

const { items } = GalleryData;

export default function GallerySection() {
  const [selected, setSelected] = useState(Math.floor(items.length / 2));
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const slider = useRef<SwiperInstance | null>(null);
  const showcase = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDialogElement>(null);
  const previewItem = previewIndex === null ? null : items[previewIndex];

  useEffect(() => {
    const panel = showcase.current;
    if (!panel) return;
    const { gsap } = getGsap();
    const media = gsap.matchMedia(panel);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-gallery-reveal]", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: panel, start: "top 85%", once: true },
      });
    });
    return () => media.revert();
  }, []);

  return (
    <section id="gallery" className="border-t border-white/10 bg-[#060916] py-24 text-white lg:py-32">
      <Container>
        <SectionHeader
          align="center"
          eyebrow={GalleryData.eyebrow}
          title1={GalleryData.title1}
          title2={GalleryData.title2}
          description={GalleryData.description}
        />

        <div ref={showcase} className="mt-10">
          <div data-gallery-reveal>
            <div role="group" aria-label="Gallery slider">
              <Swiper
                onSwiper={(instance) => { slider.current = instance; }}
                onSlideChange={(instance) => setSelected(instance.realIndex)}
                initialSlide={Math.floor(items.length / 2)}
                centeredSlides
                loop
                grabCursor
                slidesPerView={1}
                spaceBetween={16}
                breakpoints={{ 640: { slidesPerView: 3 }, 1024: { slidesPerView: 5 } }}
                className="!px-4 !pt-8 !pb-6 lg:!pt-14 lg:!pb-14"
              >
                {items.map((frame, index) => {
                  const half = Math.floor(items.length / 2);
                  const offset = (index - selected + items.length + half) % items.length - half;
                  const angle = offset * -10;
                  const scale = 1 + Math.min(Math.abs(offset), 2) * 0.11;

                  return (
                    <SwiperSlide key={frame.id}>
                      <button
                        type="button"
                        aria-label={`Preview ${frame.title}`}
                        aria-haspopup="dialog"
                        onClick={() => {
                          setPreviewIndex(index);
                          preview.current?.showModal();
                        }}
                        style={{ "--gallery-angle": `${angle}deg`, "--gallery-scale": scale } as CSSProperties}
                        className="group relative mx-auto block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-xl border border-white/25 bg-[#091124] shadow-[0_8px_24px_#0009] hover:border-[#67e8f9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67e8f9] motion-safe:transition-[transform,border-color] lg:w-[calc(100%-1rem)] lg:[transform:perspective(600px)_rotateY(var(--gallery-angle))_scaleY(var(--gallery-scale))]"
                      >
                        <Image src={frame.image} alt="" fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 60vw" className="object-cover opacity-85 group-hover:opacity-100 motion-safe:transition-opacity" />
                      </button>
                    </SwiperSlide>
                  );
                })}
              </Swiper>

              <div className="mt-2 flex justify-center gap-3" role="group" aria-label="Gallery navigation">
                <button type="button" aria-label="Previous gallery slide" onClick={() => slider.current?.slidePrev()} className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/35 bg-[#060916]/80 text-white hover:border-[#67e8f9]">
                  <ChevronLeft aria-hidden="true" className="size-5" />
                </button>
                <button type="button" aria-label="Next gallery slide" onClick={() => slider.current?.slideNext()} className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/35 bg-[#060916]/80 text-white hover:border-[#67e8f9]">
                  <ChevronRight aria-hidden="true" className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>

      <dialog
        ref={preview}
        aria-label="Gallery photo preview"
        onClose={() => setPreviewIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) preview.current?.close();
        }}
        className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-5xl overflow-auto rounded-2xl border border-[#38bdf8]/50 bg-[#080e1f] p-0 text-white backdrop:bg-black/85 motion-safe:open:animate-[gallery-preview-in_240ms_ease-out_both]"
      >
        <div className="relative">
          <form method="dialog">
            <button autoFocus aria-label="Close full image" className="absolute right-3 top-3 z-10 grid size-10 cursor-pointer place-items-center rounded-full border border-white/30 bg-black/80 hover:border-[#14f1ff]">
              <X aria-hidden="true" className="size-5" />
            </button>
          </form>
          {previewItem && (
            <div className="relative aspect-video max-h-[80dvh] bg-black">
              <Image src={previewItem.image} alt={previewItem.title} fill sizes="(min-width: 1024px) 1024px, 95vw" className="object-contain" />
            </div>
          )}
        </div>
      </dialog>
    </section>
  );
}
