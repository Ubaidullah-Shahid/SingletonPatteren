"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_MEDIA_SLOTS, SITE_CONFIG } from "@/lib/acm-data";
import { useAcmExperience } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function Frame02About() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const { scrollTo, reducedMotion } = useAcmExperience();

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#about",
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.to(".about-photo-parallax", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: "#about",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, wrapper);

    return () => ctx.revert();
  }, [reducedMotion]);

  const primaryPhoto =
    ABOUT_MEDIA_SLOTS.primaryPhotoUrl ??
    "https://cdn.stocksnap.io/img-thumbs/960w/NT1Q3GZVFI.jpg";
  const secondaryPhoto =
    ABOUT_MEDIA_SLOTS.secondaryPhotoUrl ??
    "https://cdn.stocksnap.io/img-thumbs/960w/DKO3B7QNG7.jpg";

  return (
    <div ref={wrapperRef} className="relative">
      {/* Layer 1: Kinetic Marquee Banner sliding over Hero */}
      <section
        aria-label="Chapter marquee banner"
        className="bg-logo-ground relative z-10 -mt-5 w-full overflow-hidden rounded-t-[20px] py-14 text-white sm:py-20 lg:py-24"
      >
        <div className="border-y border-white/20 py-3 sm:py-4">
          <div className="animate-marquee-track select-none">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1}
                className="editorial-hero-heading flex shrink-0 items-center whitespace-nowrap text-[clamp(4.4rem,13vw,12rem)] leading-[0.86] text-[#F1F1F1]"
              >
                <span className="pr-8 sm:pr-12">WE ARE ACM UET-NC</span>
                <span className="pr-8 text-[#FF6B1A] sm:pr-12">•</span>
                <span className="pr-8 sm:pr-12">BEYOND THE CODE</span>
                <span className="pr-8 text-[#58E6FF] sm:pr-12">•</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Layer 2: Vibrant Orange Editorial About Card */}
      <section
        id="about"
        className="editorial-section-py relative z-20 -mt-5 w-full rounded-t-[20px] bg-[#FF6B1A] text-[#111111]"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          {/* Editorial Lead Statement */}
          <div className="about-reveal max-w-5xl">
            <span className="font-mono-tech mb-4 inline-block text-[11px] font-medium tracking-[0.2em] text-[#111111]/75 uppercase">
              01 / WHO WE ARE — {SITE_CONFIG.locationTag}
            </span>
            <h2 className="font-display text-[clamp(1.8rem,4.1vw,3.55rem)] leading-[1.1] font-medium tracking-[-0.025em] text-[#111111]">
              ACM UET New Campus is a student-led computing chapter for
              ambitious builders who come together to learn, ship projects,
              compete, and lead the future of technology.
            </h2>
          </div>

          {/* 12-Column Editorial Breakdown */}
          <div className="about-reveal mt-12 grid grid-cols-1 gap-10 border-t border-[#111111]/20 pt-8 md:mt-16 md:grid-cols-12 md:pt-10">
            <div className="md:col-span-5">
              <p className="text-base font-medium text-[#111111]">
                What you can expect:
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#111111]/75">
                {SITE_CONFIG.departmentLine} · {SITE_CONFIG.institutionFull}
              </p>
            </div>

            <div className="space-y-5 text-base leading-relaxed text-[#111111]/90 md:col-span-4">
              <p>
                We unite students across software engineering, artificial
                intelligence, competitive programming, robotics, and creative
                media into one cohesive movement.
              </p>
              <p>
                From hands-on technical workshops and coding arenas to
                student-run conferences, every initiative is built to turn raw
                curiosity into real engineering capability.
              </p>
            </div>

            <div className="md:col-span-3 md:pl-8">
              <p className="mb-3 font-mono-tech text-xs tracking-[0.16em] text-[#111111]/75 uppercase">
                Explore:
              </p>
              <ul className="flex flex-col items-start gap-2 text-base font-medium">
                <li>
                  <a
                    href={SITE_CONFIG.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-underline"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo("#leadership")}
                    className="editorial-underline"
                  >
                    Hierarchy 26–27
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo("#teams")}
                    className="editorial-underline"
                  >
                    Our Wings &amp; Teams
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo("#activities")}
                    className="editorial-underline"
                  >
                    Core Tracks
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollTo("#join")}
                    className="editorial-underline"
                  >
                    Join Chapter
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Visual Showcase Row */}
          <div className="about-reveal mt-12 grid grid-cols-1 gap-10 border-t border-[#111111]/20 pt-8 md:mt-16 md:grid-cols-12 md:pt-10">
            <div className="flex flex-col justify-between md:col-span-5">
              <div>
                <h3 className="font-display text-4xl font-medium tracking-tight text-[#111111] sm:text-5xl">
                  Our chapter:
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-[#111111]/85">
                  24 executive leaders and wing heads across 5 specialized
                  departments shaping the UET New Campus computing culture.
                </p>

                <button
                  type="button"
                  onClick={() => scrollTo("#purpose")}
                  className="group mt-7 inline-flex items-center gap-6 rounded-full bg-[#111111] py-3.5 pr-4 pl-6 text-xs font-semibold tracking-[0.14em] text-[#F1F1F1] uppercase transition-all duration-300 hover:scale-[1.03] hover:bg-[#1E1E22]"
                >
                  <span>Read More</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F1F1F1] text-[#111111] transition-transform duration-300 group-hover:scale-110">
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </button>
              </div>

              {/* Secondary Mini Editorial Frame */}
              <div className="mt-10 hidden overflow-hidden rounded-2xl border border-[#111111]/15 bg-[#111111] shadow-xl md:block md:max-w-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={secondaryPhoto}
                  alt={ABOUT_MEDIA_SLOTS.secondaryPhotoLabel}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover opacity-90 transition-transform duration-700 hover:scale-105"
                />
                <div className="flex items-center justify-between px-4 py-2.5 text-[10px] text-[#F1F1F1]">
                  <span className="font-mono-tech tracking-[0.14em] uppercase">
                    {ABOUT_MEDIA_SLOTS.secondaryPhotoMeta}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B1A]" />
                </div>
              </div>
            </div>

            {/* Large Rounded Photographic Feature */}
            <div className="md:col-span-7">
              <div className="group relative overflow-hidden rounded-2xl bg-[#111111] shadow-[0_28px_70px_rgba(17,17,17,0.28)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={primaryPhoto}
                  alt={ABOUT_MEDIA_SLOTS.primaryPhotoLabel}
                  loading="lazy"
                  className="about-photo-parallax aspect-[16/11] w-full scale-105 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/70 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-4 flex items-center justify-between text-xs text-[#F1F1F1]">
                  <span className="font-mono-tech tracking-[0.16em] uppercase">
                    {ABOUT_MEDIA_SLOTS.primaryPhotoLabel}
                  </span>
                  <span className="rounded-full bg-[#FF6B1A] px-3 py-1 font-mono-tech text-[10px] font-semibold text-[#111111]">
                    UET NC
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
