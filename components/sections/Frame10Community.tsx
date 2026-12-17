"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import { SITE_CONFIG } from "@/lib/acm-data";
import { useAcmExperience } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function Frame10Community() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [rotateDeg, setRotateDeg] = useState(0);
  const { openActionLink, reducedMotion } = useAcmExperience();

  useEffect(() => {
    if (reducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - window.innerWidth / 2;
      const dy = e.clientY - window.innerHeight / 2;
      setRotateDeg(Math.atan2(dy, dx) * (180 / Math.PI) - 180);
      setPupilOffset({
        x: Math.max(-1, Math.min(1, dx / (window.innerWidth / 2))) * 8,
        y: Math.max(-1, Math.min(1, dy / (window.innerHeight / 2))) * 8,
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [reducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".community-stagger",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 72%",
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="join"
      ref={sectionRef}
      className="editorial-section-py relative z-30 -mt-5 flex min-h-[84vh] w-full flex-col items-center justify-center overflow-hidden rounded-t-[20px] bg-[#FF6B1A] text-[#111111] md:min-h-screen"
    >
      {/* Interactive Cursor-Tracking Twin Circles subtly behind the CTA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center gap-6 opacity-20 sm:gap-10"
      >
        {[0, 1].map((idx) => (
          <div
            key={idx}
            className="flex h-44 w-44 items-center justify-center rounded-full bg-[#F1F1F1] sm:h-60 sm:w-60"
          >
            <div
              className="relative flex h-28 w-28 items-center justify-center rounded-full bg-[#111111] transition-transform duration-100 ease-out sm:h-36 sm:w-36"
              style={{
                transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)`,
              }}
            >
              <div
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-2"
                style={{ transform: `translateY(-50%) rotate(${rotateDeg}deg)` }}
              >
                <div className="h-4 w-4 rounded-full bg-[#F1F1F1]" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-14">
        <span className="community-stagger font-mono-tech inline-block rounded-full border border-[#111111]/25 px-4 py-1 text-[11px] font-medium tracking-[0.2em] text-[#111111] uppercase">
          09 / JOIN THE COMMUNITY
        </span>

        <h2 className="community-stagger editorial-hero-heading mt-6 text-[clamp(3.6rem,13vw,11rem)] text-[#111111]">
          <span className="block">READY</span>
          <span className="block">TO BUILD</span>
          <span className="block">THE FUTURE?</span>
        </h2>

        <p className="community-stagger mx-auto mt-6 max-w-xl text-base font-medium leading-relaxed text-[#111111]/85 sm:text-lg">
          Whether you&apos;re into software engineering, AI, robotics, design, or
          leadership — your next opportunity at UET New Campus starts here.
        </p>

        <div className="community-stagger mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() =>
              openActionLink(SITE_CONFIG.joinUrl, {
                title: "Join ACM UET New Campus",
                description:
                  "Update SITE_CONFIG.joinUrl in lib/acm-data.ts with your official student membership or recruitment form URL.",
                configField: "SITE_CONFIG.joinUrl",
              })
            }
            className="group inline-flex items-center gap-6 rounded-full bg-[#111111] py-3.5 pr-4 pl-7 text-xs font-semibold tracking-[0.14em] text-[#F1F1F1] uppercase transition-all duration-300 hover:scale-105"
          >
            <span>Join ACM UET NC</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F1F1] text-[#111111]">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              openActionLink(SITE_CONFIG.connectUrl, {
                title: "Connect With ACM UET NC",
                description:
                  "Update SITE_CONFIG.connectUrl in lib/acm-data.ts with your official chapter contact page, Discord, or inquiry form URL.",
                configField: "SITE_CONFIG.connectUrl",
              })
            }
            className="group inline-flex items-center gap-3 rounded-full border border-[#111111]/35 bg-transparent px-6 py-4 text-xs font-semibold tracking-[0.14em] text-[#111111] uppercase transition-all duration-300 hover:bg-[#111111] hover:text-[#F1F1F1]"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Connect With Us</span>
          </button>
        </div>
      </div>
    </section>
  );
}
