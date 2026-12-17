"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_MEDIA_SLOTS, SITE_CONFIG } from "@/lib/acm-data";
import { useAcmExperience } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function Frame01Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const inlineMediaRef = useRef<HTMLSpanElement | null>(null);
  const { scrollTo, reducedMotion } = useAcmExperience();

  useEffect(() => {
    const section = sectionRef.current;
    const inner = innerRef.current;
    const inlineMedia = inlineMediaRef.current;
    if (!section || !inner || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Staggered masked line reveal
      tl.fromTo(
        ".hero-line-reveal",
        { yPercent: 115, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.95, stagger: 0.11, delay: 0.1 }
      );

      // Signature inline media pill expansion (pushes headline text cleanly)
      if (inlineMedia) {
        tl.fromTo(
          inlineMedia,
          { width: 0, marginRight: 0, opacity: 0 },
          {
            width: "auto",
            marginRight: "0.22em",
            opacity: 1,
            duration: 1.0,
            ease: "power4.inOut",
          },
          "-=0.55"
        );
      }

      // Bottom strip fade-in
      tl.fromTo(
        ".hero-bottom-fade",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.75, stagger: 0.08, ease: "power3.out" },
        "-=0.45"
      );

      // Scroll-driven parallax + blur + recess as the Marquee card slides over Hero
      gsap.to(inner, {
        yPercent: 16,
        scale: 0.95,
        opacity: 0.22,
        filter: "blur(8px)",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const heroPreviewUrl =
    ABOUT_MEDIA_SLOTS.primaryPhotoUrl ??
    "https://cdn.stocksnap.io/img-thumbs/960w/NT1Q3GZVFI.jpg";

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative z-0 flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#111111] pt-24 text-[#F1F1F1] md:pt-28"
    >
      {/* Ultra-subtle editorial ambient light without 3D model clutter */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 85% 18%, rgba(255, 107, 26, 0.07), transparent 65%), radial-gradient(ellipse 50% 45% at 15% 75%, rgba(0, 156, 222, 0.06), transparent 65%)",
        }}
        aria-hidden="true"
      />

      {/* Main Monumental Headline Stage */}
      <div
        ref={innerRef}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 py-10 sm:px-8 lg:px-14"
      >
        {/* Minimal Chapter Micro-Tag */}
        <div className="hero-bottom-fade mb-6 flex items-center gap-3 sm:mb-8">
          <span className="inline-block h-2 w-2 rounded-full bg-[#FF6B1A]" />
          <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#A1A1AA] uppercase">
            {SITE_CONFIG.fullName} · {SITE_CONFIG.campusLine}
          </span>
        </div>

        {/* Monumental Condensed 3-Line Display Headline with Inline Expanding Visual */}
        <h1 className="editorial-hero-heading text-[clamp(3.6rem,11.6vw,9.4rem)] text-[#F1F1F1]">
          <span className="reveal-mask block">
            <span className="hero-line-reveal block">WE BUILD</span>
          </span>

          <span className="reveal-mask mt-1 flex flex-wrap items-center sm:mt-1.5">
            <span
              ref={inlineMediaRef}
              className="mt-1 inline-flex shrink-0 overflow-hidden rounded-[8px] border border-white/15 bg-[#1C1C21] sm:mt-2 sm:rounded-[10px]"
              style={reducedMotion ? { marginRight: "0.22em" } : undefined}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroPreviewUrl}
                alt="ACM UET New Campus collaborative engineering lab"
                className="h-[46px] w-[78px] object-cover brightness-95 contrast-110 transition-transform duration-700 hover:scale-105 sm:h-[66px] sm:w-[112px] md:h-[82px] md:w-[138px] lg:h-[98px] lg:w-[164px]"
              />
            </span>
            <span className="hero-line-reveal inline-block">BEYOND</span>
          </span>

          <span className="reveal-mask mt-1 block sm:mt-1.5">
            <span className="hero-line-reveal block text-[#F1F1F1]">
              THE{" "}
              <span className="text-[#FF6B1A]">CODE.</span>
            </span>
          </span>
        </h1>
      </div>

      {/* Bottom Hairline Divider & 3-Column Action Strip */}
      <div className="relative z-10 border-t border-white/15 bg-[#111111]/70 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 py-6 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-14 lg:py-7">
          <p className="hero-bottom-fade text-sm font-normal tracking-tight text-[#D4D4D8] sm:text-base">
            For UET New Campus &amp; inter-university builders
          </p>

          <p className="hero-bottom-fade text-sm font-normal tracking-tight text-[#A1A1AA] sm:text-base">
            Where curiosity becomes innovation
          </p>

          {/* Signature Pill CTA + Circular Arrow Button */}
          <div className="hero-bottom-fade flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTo("#about")}
              className="group inline-flex h-10 items-center rounded-full border border-white/30 px-5 text-xs font-medium tracking-[0.12em] text-[#F1F1F1] uppercase transition-all duration-300 hover:border-[#F1F1F1] hover:bg-[#F1F1F1] hover:text-[#111111]"
            >
              <span>Explore Chapter</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo("#activities")}
              aria-label="Explore chapter tracks"
              className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-[#F1F1F1] transition-all duration-300 hover:scale-105 hover:border-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-[#111111]"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
