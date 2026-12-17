"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BookOpen, Boxes, Network, Compass, ArrowUpRight } from "lucide-react";
import { PURPOSE_PILLARS, type PurposePillar } from "@/lib/acm-data";
import { useAcmExperience } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

function PillarIcon({ type }: { type: PurposePillar["visualType"] }) {
  const props = { className: "h-4 w-4 stroke-[1.6]" };
  switch (type) {
    case "learn":
      return <BookOpen {...props} />;
    case "build":
      return <Boxes {...props} />;
    case "connect":
      return <Network {...props} />;
    case "lead":
      return <Compass {...props} />;
  }
}

export function Frame03Purpose() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const eyesStageRef = useRef<HTMLDivElement | null>(null);
  const [rotateDeg, setRotateDeg] = useState(0);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [activePillar, setActivePillar] = useState<string>(PURPOSE_PILLARS[0].id);
  const { reducedMotion } = useAcmExperience();

  useEffect(() => {
    if (reducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      const deltaX = mouseX - window.innerWidth / 2;
      const deltaY = mouseY - window.innerHeight / 2;
      const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      setRotateDeg(angle - 180);

      // Subtle pupil magnetic drift
      const nx = Math.max(-1, Math.min(1, deltaX / (window.innerWidth / 2)));
      const ny = Math.max(-1, Math.min(1, deltaY / (window.innerHeight / 2)));
      setPupilOffset({ x: nx * 10, y: ny * 10 });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [reducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".purpose-reveal",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        }
      );

      gsap.to(eyesStageRef.current, {
        scale: 1,
        ease: "none",
        scrollTrigger: {
          trigger: eyesStageRef.current,
          start: "top 85%",
          end: "center center",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const currentPillar =
    PURPOSE_PILLARS.find((p) => p.id === activePillar) ?? PURPOSE_PILLARS[0];

  return (
    <section
      id="purpose"
      ref={sectionRef}
      className="editorial-section-py relative z-10 w-full overflow-hidden bg-[#E5E5E5] text-[#111111]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="purpose-reveal mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tech text-xs font-medium tracking-[0.2em] text-[#111111]/70 uppercase">
              02 / OUR PURPOSE
            </span>
            <h2 className="font-display mt-3 max-w-3xl text-4xl leading-[1.03] font-semibold tracking-[-0.03em] text-[#111111] sm:text-5xl lg:text-6xl">
              We don&apos;t just learn technology.{" "}
              <span className="text-[#FF6B1A]">We create possibilities.</span>
            </h2>
          </div>

          <p className="font-mono-tech max-w-xs text-xs leading-relaxed tracking-[0.12em] text-[#111111]/70 uppercase">
            MOVE YOUR CURSOR TO INTERACT — FOUR PILLARS DRIVING ACM UET NEW
            CAMPUS.
          </p>
        </div>

        {/* Signature Interactive Cursor-Tracking Optical Stage */}
        <div
          ref={eyesStageRef}
          className="purpose-reveal relative mb-12 flex min-h-[340px] w-full scale-[0.97] flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#004D43] px-6 py-12 text-[#F1F1F1] shadow-[0_24px_60px_rgba(17,17,17,0.16)] sm:min-h-[420px]"
        >
          {/* Subtle architectural dot pattern */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.45) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative z-10 flex items-center justify-center gap-6 sm:gap-12">
            {["VISION", "CRAFT"].map((label, idx) => (
              <div
                key={label}
                className="flex h-36 w-36 items-center justify-center rounded-full bg-[#F1F1F1] shadow-2xl sm:h-52 sm:w-52"
              >
                <div
                  className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#111111] transition-transform duration-100 ease-out sm:h-32 sm:w-32"
                  style={{
                    transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)`,
                  }}
                >
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#F1F1F1]/85 uppercase sm:text-xs">
                    {idx === 0 ? "CODE" : "CREATE"}
                  </span>

                  {/* Rotating orbital iris highlight */}
                  <div
                    className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 px-1.5"
                    style={{
                      transform: `translateY(-50%) rotate(${rotateDeg}deg)`,
                    }}
                  >
                    <div className="h-4 w-4 rounded-full bg-[#F1F1F1] shadow-[0_0_12px_rgba(255,255,255,0.8)] sm:h-5 sm:w-5" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="rounded-full border border-white/25 bg-black/25 px-4 py-1.5 font-mono-tech text-[11px] tracking-[0.16em] text-[#CDEA68] uppercase backdrop-blur-sm">
              ACTIVE PILLAR: {currentPillar.number} · {currentPillar.title}
            </span>
          </div>
        </div>

        {/* 4 Interactive Purpose Cards */}
        <div className="purpose-reveal grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PURPOSE_PILLARS.map((pillar) => {
            const isActive = activePillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onMouseEnter={() => setActivePillar(pillar.id)}
                onClick={() => setActivePillar(pillar.id)}
                className={`group flex flex-col justify-between rounded-2xl border p-7 text-left transition-all duration-400 ${
                  isActive
                    ? "-translate-y-1.5 border-[#111111] bg-[#111111] text-[#F1F1F1] shadow-[0_22px_50px_rgba(17,17,17,0.2)]"
                    : "border-[#111111]/15 bg-white/75 text-[#111111] hover:-translate-y-1 hover:border-[#111111]/45 hover:bg-white"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                      isActive
                        ? "border-[#FF6B1A] bg-[#FF6B1A] text-[#111111]"
                        : "border-[#111111]/20 bg-[#E5E5E5] text-[#111111]"
                    }`}
                  >
                    <PillarIcon type={pillar.visualType} />
                  </div>
                  <span
                    className={`font-mono-tech text-xs tracking-[0.18em] ${
                      isActive ? "text-[#FF6B1A]" : "text-[#111111]/60"
                    }`}
                  >
                    {pillar.number}
                  </span>
                </div>

                <div className="mt-10">
                  <h3 className="font-display text-3xl font-semibold tracking-tight">
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isActive ? "text-[#D4D4D8]" : "text-[#111111]/75"
                    }`}
                  >
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 flex w-full items-center justify-between border-t border-current/15 pt-4">
                  <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase opacity-70">
                    {pillar.metricTag.split("//")[0]}
                  </span>
                  <ArrowUpRight
                    className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isActive ? "text-[#FF6B1A]" : "text-[#111111]"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
