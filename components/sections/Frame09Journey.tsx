"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMPACT_STATS, JOURNEY_MILESTONES } from "@/lib/acm-data";
import { EditorialPhotoPlaceholder } from "@/components/PlaceholderVisuals";
import { useAcmExperience } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const STAT_THEMES = [
  "bg-[#004D43] text-[#CDEA68]",
  "bg-[#18181B] text-[#F1F1F1]",
  "bg-[#140826] text-[#58E6FF]",
  "bg-[#1F1F23] text-[#FF6B1A]",
];

export function Frame09Journey() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion } = useAcmExperience();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".journey-line-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".journey-timeline",
            start: "top 72%",
            end: "bottom 65%",
            scrub: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".journey-milestone").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              once: true,
            },
          }
        );
      });

      gsap.utils
        .toArray<HTMLElement>("[data-verified-count]")
        .forEach((el) => {
          const target = Number(el.dataset.verifiedCount);
          const suffix = el.dataset.suffix ?? "";
          if (!Number.isFinite(target)) return;

          const counter = { val: 0 };
          gsap.to(counter, {
            val: target,
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(counter.val)}${suffix}`;
            },
          });
        });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="editorial-section-py relative z-20 -mt-5 w-full overflow-hidden rounded-t-[20px] bg-[#111111] text-[#F1F1F1]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="mb-14 max-w-3xl lg:mb-20">
          <span className="font-mono-tech text-xs tracking-[0.22em] text-[#FF6B1A] uppercase">
            08 / OUR IMPACT &amp; JOURNEY
          </span>
          <h2 className="editorial-hero-heading mt-3 text-5xl text-[#F1F1F1] sm:text-7xl">
            Every milestone{" "}
            <span className="text-[#FF6B1A]">starts with an idea.</span>
          </h2>
        </div>

        {/* Ochi-Style Bold Rounded Stat Cards */}
        <div className="mb-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_STATS.map((stat, i) => {
            const hasValue = typeof stat.value === "number";
            return (
              <div
                key={stat.id}
                className={`group flex min-h-[210px] flex-col justify-between rounded-2xl border border-white/10 p-7 transition-transform duration-300 hover:-translate-y-1 ${
                  STAT_THEMES[i % STAT_THEMES.length]
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] uppercase opacity-75">
                    TERM 2026–27
                  </span>
                  <span className="rounded-full border border-current/30 px-2.5 py-0.5 font-mono-tech text-[10px] uppercase">
                    ACM UET-NC
                  </span>
                </div>

                <div>
                  {hasValue ? (
                    <div
                      data-verified-count={stat.value}
                      data-suffix={stat.suffix ?? ""}
                      className="editorial-hero-heading text-6xl sm:text-7xl"
                    >
                      {stat.value}
                      {stat.suffix ?? ""}
                    </div>
                  ) : (
                    <div className="font-mono-tech text-sm">
                      {stat.placeholder}
                    </div>
                  )}
                  <p className="mt-2 text-sm font-medium text-[#F1F1F1]/90">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Glowing Timeline */}
        <div className="journey-timeline relative pl-7 sm:pl-10 lg:pl-0">
          <div className="pointer-events-none absolute top-0 bottom-0 left-2.5 w-[2px] bg-white/12 lg:left-1/2 lg:-translate-x-1/2" />
          <div className="journey-line-fill pointer-events-none absolute top-0 bottom-0 left-2.5 w-[2px] origin-top bg-gradient-to-b from-[#FF6B1A] via-[#009CDE] to-[#58E6FF] lg:left-1/2 lg:-translate-x-1/2" />

          <div className="space-y-16 lg:space-y-20">
            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <article
                  key={milestone.id}
                  className="journey-milestone relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  <div className="absolute top-3 -left-[23px] z-10 flex h-4 w-4 items-center justify-center rounded-full border border-[#FF6B1A] bg-[#111111] shadow-[0_0_14px_rgba(255,107,26,0.65)] sm:-left-[35px] lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B1A]" />
                  </div>

                  <div
                    className={`lg:col-span-5 ${
                      isLeft
                        ? "lg:col-start-1 lg:text-right"
                        : "lg:col-start-8 lg:order-2"
                    }`}
                  >
                    <span className="font-mono-tech inline-block rounded-full border border-[#FF6B1A]/40 bg-[#18181B] px-3.5 py-1 text-[11px] tracking-[0.18em] text-[#FF6B1A] uppercase">
                      {milestone.yearOrDate}
                    </span>

                    <p className="font-mono-tech mt-3 text-[10px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                      {milestone.tag}
                    </p>

                    <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#F1F1F1] sm:text-3xl">
                      {milestone.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                      {milestone.description}
                    </p>
                  </div>

                  <div
                    className={`lg:col-span-5 ${
                      isLeft
                        ? "lg:col-start-8"
                        : "lg:col-start-1 lg:order-1"
                    }`}
                  >
                    <EditorialPhotoPlaceholder
                      imageUrl={milestone.photoUrl}
                      label={milestone.photoLabel}
                      metaTag={milestone.yearOrDate}
                      alt={`Milestone photograph for ${milestone.title}`}
                      className="aspect-[16/10] w-full rounded-2xl"
                      accent={idx % 2 === 0 ? "blue" : "indigo"}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
