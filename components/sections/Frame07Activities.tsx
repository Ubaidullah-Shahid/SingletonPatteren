"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { ACTIVITIES } from "@/lib/acm-data";
import { useAcmExperience } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const SHORT_FLOAT_TITLES: Record<string, string> = {
  "act-01": "SOFTWARE",
  "act-02": "AI SYSTEMS",
  "act-03": "WORKSHOPS",
  "act-04": "HACKATHONS",
  "act-05": "CAREERS",
  "act-06": "PROJECTS",
  "act-07": "COMMUNITY",
};

export function Frame07Activities() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const { scrollTo, reducedMotion } = useAcmExperience();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".activity-card-reveal",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".activities-grid",
            start: "top 80%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="activities"
      ref={sectionRef}
      className="editorial-section-py relative z-20 -mt-5 w-full overflow-hidden rounded-t-[20px] border-t border-white/12 bg-[#111111] text-[#F1F1F1]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/15 pb-8 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tech text-xs tracking-[0.22em] text-[#FF6B1A] uppercase">
              06 / FEATURED TRACKS &amp; EVENTS
            </span>
            <h2 className="editorial-hero-heading mt-3 text-5xl text-[#F1F1F1] sm:text-7xl">
              Curiosity is just{" "}
              <span className="text-[#FF6B1A]">the beginning.</span>
            </h2>
          </div>

          <p className="font-mono-tech text-[11px] tracking-[0.18em] text-[#A1A1AA] uppercase">
            HOVER ANY CARD TO INSPECT TRACK · {ACTIVITIES.length} CORE PROGRAMS
          </p>
        </div>

        {/* 2-Column Featured Showcase Grid (Ochi / acmuetnc.tech Split-Character Hover) */}
        <div className="activities-grid grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {ACTIVITIES.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            const floatTitle =
              SHORT_FLOAT_TITLES[item.id] ?? item.category.split(" ")[0];
            const isFullSpan = idx === ACTIVITIES.length - 1 && ACTIVITIES.length % 2 === 1;

            return (
              <article
                key={item.id}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`activity-card-reveal group relative flex flex-col ${
                  isFullSpan ? "md:col-span-2" : ""
                }`}
              >
                {/* Top Bullet Label */}
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                        isHovered ? "bg-[#FF6B1A]" : "bg-[#F1F1F1]"
                      }`}
                    />
                    <span className="font-mono-tech text-xs tracking-[0.16em] text-[#F1F1F1] uppercase">
                      {item.index} / {item.category}
                    </span>
                  </div>
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#A1A1AA]">
                    {item.accentCoordinate}
                  </span>
                </div>

                {/* Card Media Container with Outer Shrink + Inner Zoom + Split-Letter Floating Title */}
                <div
                  className={`relative overflow-hidden rounded-2xl bg-[#18181B] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isHovered ? "scale-[0.97]" : "scale-100"
                  } ${isFullSpan ? "aspect-[21/9]" : "aspect-[16/11]"}`}
                >
                  {item.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className={`h-full w-full object-cover brightness-80 contrast-105 transition-transform duration-700 ease-out ${
                        isHovered ? "scale-[1.07] brightness-60" : "scale-100"
                      }`}
                    />
                  ) : (
                    <div className="h-full w-full bg-gradient-to-br from-[#18181B] to-[#0D0D10]" />
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/85 via-[#111111]/20 to-transparent" />

                  {/* Signature Split-Character Center Reveal */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden px-4 text-center"
                  >
                    <span className="editorial-hero-heading flex flex-wrap justify-center overflow-hidden text-[clamp(3.2rem,6.5vw,6.2rem)] leading-none text-[#FF6B1A] drop-shadow-[0_10px_28px_rgba(0,0,0,0.65)]">
                      {floatTitle.split("").map((char, cIdx) => (
                        <span
                          key={cIdx}
                          className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          style={{
                            transform: isHovered
                              ? "translateY(0%)"
                              : "translateY(115%)",
                            transitionDelay: `${cIdx * 24}ms`,
                          }}
                        >
                          {char === " " ? "\u00A0" : char}
                        </span>
                      ))}
                    </span>
                  </div>
                </div>

                {/* Card Copy + Pill Tags */}
                <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="max-w-xl">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F1F1F1] transition-colors group-hover:text-[#FF6B1A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {item.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollTo("#join")}
                    className="group/btn inline-flex shrink-0 items-center gap-2 rounded-full border border-white/25 px-4 py-2 font-mono-tech text-[10px] tracking-[0.14em] text-[#F1F1F1] uppercase transition-all duration-300 hover:border-[#F1F1F1] hover:bg-[#F1F1F1] hover:text-[#111111]"
                  >
                    <span>Participate</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:rotate-45" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
