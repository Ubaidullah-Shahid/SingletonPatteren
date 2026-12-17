"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  BrainCircuit,
  CalendarRange,
  Code2,
  Megaphone,
  PenTool,
  ChevronDown,
} from "lucide-react";
import { DEPARTMENTS, type DepartmentItem } from "@/lib/acm-data";
import { useAcmExperience } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

function DepartmentIcon({ theme }: { theme: DepartmentItem["visualTheme"] }) {
  const cls = "h-4 w-4 stroke-[1.6] text-[#FF6B1A]";
  switch (theme) {
    case "architecture":
      return <Code2 className={cls} />;
    case "neural":
      return <BrainCircuit className={cls} />;
    case "stage":
      return <CalendarRange className={cls} />;
    case "geometry":
      return <PenTool className={cls} />;
    case "signals":
    default:
      return <Megaphone className={cls} />;
  }
}

export function Frame06Teams() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(
    DEPARTMENTS[0]?.id ?? null
  );
  const { reducedMotion } = useAcmExperience();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".team-row-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".teams-accordion",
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
      id="teams"
      ref={sectionRef}
      className="editorial-section-py relative z-20 w-full overflow-hidden border-t border-white/10 bg-[#111111] text-[#F1F1F1]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:mb-16 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tech text-xs tracking-[0.22em] text-[#FF6B1A] uppercase">
              05 / OUR TEAMS &amp; DEPARTMENTS
            </span>
            <h2 className="editorial-hero-heading mt-3 text-5xl text-[#F1F1F1] sm:text-7xl">
              Different talents.{" "}
              <span className="text-[#FF6B1A]">One vision.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              Every wing brings a distinct craft to the chapter—from systems
              engineering and AI to event architecture and visual identity.
            </p>
            <p className="font-mono-tech mt-2 text-[10px] tracking-[0.18em] text-[#FF6B1A] uppercase">
              05 DEPARTMENTS ACROSS TECH &amp; NON-TECH WINGS
            </p>
          </div>
        </div>

        {/* Clean Editorial Bordered Accordion List */}
        <div className="teams-accordion border-t border-white/15">
          {DEPARTMENTS.map((dept) => {
            const isExpanded = expandedId === dept.id;
            return (
              <div
                key={dept.id}
                className="team-row-reveal border-b border-white/15 transition-colors duration-300"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : dept.id)}
                  aria-expanded={isExpanded}
                  className="group grid w-full grid-cols-1 items-center gap-4 py-6 text-left transition-colors hover:bg-white/[0.02] md:grid-cols-12 md:py-7"
                >
                  {/* Code + Wing */}
                  <div className="flex items-center gap-3 md:col-span-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#18181B]">
                      <DepartmentIcon theme={dept.visualTheme} />
                    </div>
                    <div>
                      <span className="font-mono-tech block text-[10px] tracking-[0.18em] text-[#FF6B1A]">
                        {dept.code}
                      </span>
                      <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#A1A1AA] uppercase">
                        {dept.shortLabel}
                      </span>
                    </div>
                  </div>

                  {/* Department Title */}
                  <div className="md:col-span-4">
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F1F1F1] transition-transform duration-300 group-hover:translate-x-1.5 sm:text-3xl">
                      {dept.name}
                    </h3>
                  </div>

                  {/* Lead Preview */}
                  <div className="flex items-center gap-3 md:col-span-3">
                    <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/25 bg-[#18181B]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={dept.leadPortraitUrl}
                        alt={dept.leadName}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#F1F1F1]">
                        {dept.leadName}
                      </p>
                      <p className="font-mono-tech truncate text-[10px] text-[#A1A1AA]">
                        Director
                      </p>
                    </div>
                  </div>

                  {/* Expand Pill */}
                  <div className="flex items-center justify-between md:col-span-2 md:justify-end">
                    <span className="font-mono-tech rounded-full border border-white/20 px-3.5 py-1.5 text-[10px] tracking-[0.14em] text-[#F1F1F1] uppercase transition-colors group-hover:border-[#FF6B1A] group-hover:text-[#FF6B1A]">
                      {isExpanded ? "Close" : `Read (${dept.members.length})`}
                    </span>
                    <ChevronDown
                      className={`ml-3 h-4 w-4 text-[#FF6B1A] transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Smooth Expandable Details */}
                {isExpanded && (
                  <div className="grid grid-cols-1 gap-8 pb-8 pt-2 md:grid-cols-12">
                    <div className="md:col-span-5 md:col-start-4">
                      <p className="text-sm leading-relaxed text-[#D4D4D8] sm:text-base">
                        {dept.description}
                      </p>
                      <p className="font-mono-tech mt-3 text-[11px] text-[#A1A1AA]">
                        Led by {dept.leadName} · {dept.leadTitle}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:col-span-4">
                      {dept.members.map((m) => (
                        <div
                          key={m.id}
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#18181B] px-3 py-2.5"
                        >
                          <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/20">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={m.portraitUrl}
                              alt={`${m.name}, ${m.role}`}
                              loading="lazy"
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#F1F1F1]">
                              {m.name}
                            </p>
                            <p className="font-mono-tech truncate text-[9px] text-[#A1A1AA]">
                              {m.role}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
