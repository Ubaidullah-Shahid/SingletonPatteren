"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_CONFIG } from "@/lib/acm-data";
import { useAcmExperience } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function Frame04NewEra() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion } = useAcmExperience();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Opposing horizontal kinetic scroll drift on giant lines
      gsap.fromTo(
        ".era-drift-left",
        { xPercent: -6, opacity: 0.35 },
        {
          xPercent: 2,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "center center",
            scrub: 0.75,
          },
        }
      );

      gsap.fromTo(
        ".era-drift-right",
        { xPercent: 6, opacity: 0.35 },
        {
          xPercent: -2,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "center center",
            scrub: 0.75,
          },
        }
      );

      gsap.fromTo(
        ".era-sub-fade",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 65%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="new-era"
      ref={sectionRef}
      className="editorial-section-py relative z-20 -mt-5 flex w-full items-center justify-center overflow-hidden rounded-t-[20px] bg-[#111111] text-[#F1F1F1]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(255, 107, 26, 0.08), transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center px-5 py-12 text-center sm:px-8 lg:px-14">
        <span className="era-sub-fade font-mono-tech mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] tracking-[0.22em] text-[#FF6B1A] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B1A]" />
          03 / THE NEW CHAPTER
        </span>

        <h2 className="editorial-hero-heading w-full text-[clamp(3.2rem,11.5vw,9.8rem)]">
          <span className="era-drift-left block text-[#F1F1F1]">
            NEW MINDS.
          </span>
          <span className="era-drift-right block text-[#A1A1AA]">
            NEW VISION.
          </span>
          <span className="era-drift-left block text-[#FF6B1A]">NEW ERA.</span>
        </h2>

        <p className="era-sub-fade mt-8 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          Introducing the next generation of student leadership driving ACM UET
          New Campus forward.
        </p>

        <div className="era-sub-fade mt-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-5 py-2.5">
          <span className="h-2 w-2 rounded-full bg-[#58E6FF]" />
          <span className="font-mono-tech text-xs tracking-[0.2em] text-[#F1F1F1] uppercase">
            EXECUTIVE BODY — {SITE_CONFIG.officialTermPlaceholder}
          </span>
        </div>
      </div>
    </section>
  );
}
