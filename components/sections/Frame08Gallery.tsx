"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GALLERY_MOMENTS } from "@/lib/acm-data";
import { EditorialPhotoPlaceholder } from "@/components/PlaceholderVisuals";
import { useAcmExperience } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function Frame08Gallery() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const { reducedMotion } = useAcmExperience();

  const categories = ["All", ...GALLERY_MOMENTS.map((m) => m.category)];
  const visibleMoments =
    selectedCategory === "All"
      ? GALLERY_MOMENTS
      : GALLERY_MOMENTS.filter((m) => m.category === selectedCategory);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".gallery-reveal",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".gallery-layout",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const featureMoment = visibleMoments[0];
  const secondaryMoments = visibleMoments.slice(1);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="editorial-section-py relative z-20 -mt-5 w-full overflow-hidden rounded-t-[20px] bg-[#E5E5E5] text-[#111111]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tech text-xs font-medium tracking-[0.22em] text-[#111111]/70 uppercase">
              07 / LIFE AT ACM
            </span>
            <h2 className="editorial-hero-heading mt-3 text-5xl text-[#111111] sm:text-7xl">
              Real people. Real moments.{" "}
              <span className="text-[#FF6B1A]">Real impact.</span>
            </h2>
          </div>

          <p className="font-mono-tech max-w-sm text-[11px] leading-relaxed tracking-[0.14em] text-[#111111]/70 uppercase">
            CHAPTER CULTURE &amp; DOCUMENTARY HIGHLIGHTS — UET NEW CAMPUS.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="no-scrollbar mb-10 flex items-center gap-2 overflow-x-auto pb-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`font-mono-tech shrink-0 rounded-full border px-4 py-2 text-[11px] tracking-[0.12em] uppercase transition-all ${
                  active
                    ? "border-[#111111] bg-[#111111] text-[#F1F1F1]"
                    : "border-[#111111]/20 bg-white/60 text-[#111111]/80 hover:border-[#111111] hover:bg-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Documentary Layout */}
        <div className="gallery-layout space-y-8">
          {featureMoment && (
            <article className="gallery-reveal group relative rounded-2xl border border-[#111111]/12 bg-white p-4 shadow-sm sm:p-6">
              <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <EditorialPhotoPlaceholder
                    imageUrl={featureMoment.imageUrl}
                    label={featureMoment.title}
                    metaTag={`FEATURED // ${featureMoment.category.toUpperCase()}`}
                    subLabel={featureMoment.caption}
                    alt={`Photograph for ${featureMoment.category}`}
                    className="aspect-[16/9] w-full rounded-xl"
                    accent="blue"
                  />
                </div>
                <div className="flex flex-col justify-between lg:col-span-4 lg:pl-4">
                  <div>
                    <span className="font-mono-tech rounded-full bg-[#FF6B1A]/15 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#D94E00] uppercase">
                      {featureMoment.category}
                    </span>
                    <h3 className="font-display mt-4 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
                      {featureMoment.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#111111]/75 sm:text-base">
                      {featureMoment.caption}
                    </p>
                  </div>

                  <div className="mt-8 space-y-2 border-t border-[#111111]/12 pt-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono-tech text-[#111111]/60">
                        DATE
                      </span>
                      <span className="font-mono-tech font-medium text-[#111111]">
                        {featureMoment.datePlaceholder}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono-tech text-[#111111]/60">
                        LOCATION
                      </span>
                      <span className="font-mono-tech font-medium text-[#111111]">
                        {featureMoment.locationPlaceholder}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}

          {secondaryMoments.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
              {secondaryMoments.map((moment, idx) => {
                const spanMap = [
                  "lg:col-span-5",
                  "lg:col-span-7",
                  "lg:col-span-4",
                  "lg:col-span-4",
                  "lg:col-span-4",
                  "lg:col-span-12",
                ];
                const aspectMap = [
                  "aspect-[4/4.2]",
                  "aspect-[16/10]",
                  "aspect-[4/3]",
                  "aspect-[4/3]",
                  "aspect-[4/3]",
                  "aspect-[21/9]",
                ];
                return (
                  <article
                    key={moment.id}
                    className={`gallery-reveal group flex flex-col justify-between rounded-2xl border border-[#111111]/12 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                      spanMap[idx % spanMap.length]
                    }`}
                  >
                    <EditorialPhotoPlaceholder
                      imageUrl={moment.imageUrl}
                      label={moment.title}
                      metaTag={moment.category.toUpperCase()}
                      alt={`Photograph for ${moment.category}`}
                      className={`w-full rounded-xl ${aspectMap[idx % aspectMap.length]}`}
                      accent={idx % 2 === 0 ? "cyan" : "indigo"}
                    />
                    <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                      <div>
                        <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#D94E00] uppercase">
                          {moment.category}
                        </span>
                        <h3 className="font-display mt-1 text-lg font-semibold text-[#111111]">
                          {moment.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#111111]/70">
                          {moment.caption}
                        </p>
                      </div>
                      <div className="font-mono-tech shrink-0 text-right text-[10px] tracking-[0.12em] text-[#111111]/60">
                        <div>{moment.datePlaceholder}</div>
                        <div className="font-medium text-[#111111]">
                          {moment.locationPlaceholder}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
