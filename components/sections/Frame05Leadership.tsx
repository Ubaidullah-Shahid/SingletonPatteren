"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  AtSign,
  Crown,
  ExternalLink,
  Layers,
  Network,
  Sparkles,
} from "lucide-react";
import {
  SITE_CONFIG,
  TEAM_MEMBERS,
  type TeamMember,
  type TeamWing,
} from "@/lib/acm-data";
import { PortraitPlaceholder } from "@/components/PlaceholderVisuals";
import { useAcmExperience } from "@/components/SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const MEMBER_BY_ID = new Map<string, TeamMember>(
  TEAM_MEMBERS.map((m) => [m.id, m])
);

function wingAccent(wing: TeamWing) {
  if (wing === "non-tech") {
    return {
      border: "border-white/12",
      activeBorder: "border-[#FF6B1A] shadow-[0_0_26px_rgba(255,107,26,0.24)]",
      badge: "border-[#FF6B1A]/40 bg-[#FF6B1A]/15 text-[#FF8A4C]",
      stroke: "#FF6B1A",
    };
  }
  if (wing === "tech") {
    return {
      border: "border-white/12",
      activeBorder: "border-[#58E6FF] shadow-[0_0_26px_rgba(88,230,255,0.24)]",
      badge: "border-[#009CDE]/45 bg-[#009CDE]/15 text-[#58E6FF]",
      stroke: "#58E6FF",
    };
  }
  return {
    border: "border-white/15",
    activeBorder: "border-[#F1F1F1] shadow-[0_0_28px_rgba(241,241,241,0.18)]",
    badge: "border-white/30 bg-white/10 text-[#F1F1F1]",
    stroke: "#F1F1F1",
  };
}

function OrgNodeButton({
  member,
  active,
  onSelect,
  compact = false,
}: {
  member: TeamMember;
  active: boolean;
  onSelect: (id: string) => void;
  compact?: boolean;
}) {
  const accent = wingAccent(member.wing);

  return (
    <button
      type="button"
      onClick={() => onSelect(member.id)}
      aria-pressed={active}
      aria-label={`${member.order}. ${member.title}, ${member.name}`}
      className={`group relative flex w-full items-center gap-2.5 rounded-xl border bg-[#16161A] text-left transition-all duration-300 ${
        compact ? "px-2.5 py-2" : "px-3 py-2.5"
      } ${
        active
          ? `${accent.activeBorder} bg-[#1E1E24]`
          : `${accent.border} hover:-translate-y-0.5 hover:border-white/40 hover:bg-[#1C1C21]`
      }`}
    >
      <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/20 bg-[#111111]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={member.portraitUrl}
          alt={member.name}
          className="h-full w-full object-cover object-top"
        />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-1.5">
          <span className="font-mono-tech text-[9px] tracking-[0.16em] text-[#FF6B1A]">
            {member.order}
          </span>
          {member.rank === 1 && (
            <Crown className="h-3 w-3 shrink-0 text-[#FF6B1A]" />
          )}
        </div>
        <p className="font-display truncate text-xs font-semibold tracking-tight text-[#F1F1F1]">
          {member.shortTitle}
        </p>
        <p className="truncate text-[11px] text-[#A1A1AA]">{member.name}</p>
      </div>
    </button>
  );
}

export function Frame05Leadership() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<string>("president");
  const [wingFilter, setWingFilter] = useState<"all" | TeamWing>("all");
  const [viewMode, setViewMode] = useState<"hierarchy" | "roster">("hierarchy");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const { reducedMotion } = useAcmExperience();

  const activeIndex = useMemo(() => {
    const idx = TEAM_MEMBERS.findIndex((m) => m.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [activeId]);

  const activeMember = TEAM_MEMBERS[activeIndex] ?? TEAM_MEMBERS[0];

  const handleSelectMember = (id: string, scrollIntoSpotlight = false) => {
    setActiveId(id);
    if (scrollIntoSpotlight && spotlightRef.current) {
      spotlightRef.current.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "nearest",
      });
    }
  };

  const handleStep = (delta: number) => {
    const nextIdx =
      (activeIndex + delta + TEAM_MEMBERS.length) % TEAM_MEMBERS.length;
    setActiveId(TEAM_MEMBERS[nextIdx].id);
  };

  const handlePassMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 14,
      ry: (x - 0.5) * 14,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const resetPassTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".leadership-reveal",
        { y: 26, opacity: 0 },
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
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const president = MEMBER_BY_ID.get("president")!;
  const execCouncil = [
    MEMBER_BY_ID.get("vp-non-tech")!,
    MEMBER_BY_ID.get("general-secretary")!,
    MEMBER_BY_ID.get("treasurer")!,
    MEMBER_BY_ID.get("vp-tech")!,
  ];

  const branches = [
    {
      director: MEMBER_BY_ID.get("director-event-operations")!,
      heads: [
        MEMBER_BY_ID.get("head-event-management-logistics")!,
        MEMBER_BY_ID.get("head-decor")!,
        MEMBER_BY_ID.get("head-internal-operations")!,
      ],
    },
    {
      director: MEMBER_BY_ID.get("director-creative-media")!,
      heads: [
        MEMBER_BY_ID.get("head-photography")!,
        MEMBER_BY_ID.get("head-brand-visual-design")!,
      ],
    },
    {
      director: MEMBER_BY_ID.get("director-marketing")!,
      heads: [
        MEMBER_BY_ID.get("head-social-media")!,
        MEMBER_BY_ID.get("head-pr-sponsorship")!,
      ],
    },
    {
      director: MEMBER_BY_ID.get("director-robotics")!,
      heads: [
        MEMBER_BY_ID.get("head-logic-automation")!,
        MEMBER_BY_ID.get("head-systems-hardware")!,
      ],
    },
    {
      director: MEMBER_BY_ID.get("director-technical-operations")!,
      heads: [
        MEMBER_BY_ID.get("head-cybersecurity")!,
        MEMBER_BY_ID.get("head-competitive-programming-dsa")!,
        MEMBER_BY_ID.get("head-ai-data-science")!,
        MEMBER_BY_ID.get("head-workshops")!,
        MEMBER_BY_ID.get("head-development")!,
      ],
    },
  ];

  const filteredRoster =
    wingFilter === "all"
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.wing === wingFilter);

  const activeAccent = wingAccent(activeMember.wing);
  const parentMember = activeMember.reportsTo
    ? MEMBER_BY_ID.get(activeMember.reportsTo)
    : null;
  const directReportMembers = activeMember.directReports
    .map((id) => MEMBER_BY_ID.get(id))
    .filter((m): m is TeamMember => Boolean(m));

  return (
    <section
      id="leadership"
      ref={sectionRef}
      className="editorial-section-py relative z-20 w-full overflow-hidden border-t border-white/10 bg-[#111111] text-[#F1F1F1]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <div className="leadership-reveal mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono-tech text-xs tracking-[0.22em] text-[#FF6B1A] uppercase">
              04 / EXECUTIVE BODY &amp; HIERARCHY
            </span>
            <h2 className="editorial-hero-heading mt-3 text-5xl text-[#F1F1F1] sm:text-7xl lg:text-8xl">
              The minds behind{" "}
              <span className="text-[#FF6B1A]">the movement.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 lg:items-end">
            <span className="font-mono-tech rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-[11px] tracking-[0.18em] text-[#D4D4D8] uppercase">
              TEAM {SITE_CONFIG.officialTermPlaceholder} · 24 POSITIONS
            </span>

            {/* Pill Switcher */}
            <div className="inline-flex rounded-full border border-white/15 bg-[#18181B] p-1">
              <button
                type="button"
                onClick={() => setViewMode("hierarchy")}
                className={`font-mono-tech inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] tracking-[0.12em] uppercase transition-all ${
                  viewMode === "hierarchy"
                    ? "bg-[#F1F1F1] text-[#111111]"
                    : "text-[#A1A1AA] hover:text-[#F1F1F1]"
                }`}
              >
                <Network className="h-3.5 w-3.5" />
                Hierarchy Tree
              </button>
              <button
                type="button"
                onClick={() => setViewMode("roster")}
                className={`font-mono-tech inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] tracking-[0.12em] uppercase transition-all ${
                  viewMode === "roster"
                    ? "bg-[#F1F1F1] text-[#111111]"
                    : "text-[#A1A1AA] hover:text-[#F1F1F1]"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                Roster (01–24)
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Hierarchy Tree */}
        {viewMode === "hierarchy" && (
          <div className="leadership-reveal mb-12 rounded-2xl border border-white/12 bg-[#16161A]/85 p-5 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex flex-wrap items-center gap-4 text-[11px]">
                <span className="font-mono-tech inline-flex items-center gap-2 text-[#F1F1F1]">
                  <span className="h-2 w-2 rounded-full bg-[#F1F1F1]" />
                  Executive
                </span>
                <span className="font-mono-tech inline-flex items-center gap-2 text-[#FF8A4C]">
                  <span className="h-2 w-2 rounded-full bg-[#FF6B1A]" />
                  Non-Tech Wing
                </span>
                <span className="font-mono-tech inline-flex items-center gap-2 text-[#58E6FF]">
                  <span className="h-2 w-2 rounded-full bg-[#58E6FF]" />
                  Tech Wing
                </span>
              </div>
              <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                CLICK ANY POSITION TO INSPECT 3D PASS
              </span>
            </div>

            {/* Tier 1: President */}
            <div className="flex flex-col items-center">
              <div className="w-full max-w-[270px]">
                <OrgNodeButton
                  member={president}
                  active={activeId === president.id}
                  onSelect={(id) => handleSelectMember(id, true)}
                />
              </div>
              <div className="hidden h-7 w-px bg-white/25 md:block" />
            </div>

            {/* Tier 2 Connector */}
            <div className="relative mx-auto hidden max-w-5xl md:block">
              <div className="h-px bg-gradient-to-r from-[#FF6B1A]/60 via-white/40 to-[#58E6FF]/60" />
              <div className="grid grid-cols-4">
                {execCouncil.map((m) => (
                  <div key={m.id} className="flex justify-center">
                    <div className="h-5 w-px bg-white/25" />
                  </div>
                ))}
              </div>
            </div>

            {/* Tier 2: Executive Council */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 md:mt-0 md:grid-cols-4 lg:gap-4">
              {execCouncil.map((member) => (
                <OrgNodeButton
                  key={member.id}
                  member={member}
                  active={activeId === member.id}
                  onSelect={(id) => handleSelectMember(id, true)}
                />
              ))}
            </div>

            {/* Wing Bridges */}
            <div className="my-5 hidden grid-cols-12 items-center md:grid">
              <div className="col-span-7 flex flex-col items-center pr-3">
                <div className="h-5 w-px bg-[#FF6B1A]/50" />
                <div className="h-px w-4/5 bg-[#FF6B1A]/40" />
              </div>
              <div className="col-span-5 flex flex-col items-center pl-3">
                <div className="h-5 w-px bg-[#58E6FF]/50" />
                <div className="h-px w-3/4 bg-[#58E6FF]/40" />
              </div>
            </div>

            {/* Tiers 3 & 4 */}
            <div className="mt-6 grid grid-cols-1 gap-4 md:mt-0 md:grid-cols-2 xl:grid-cols-5">
              {branches.map((branch) => {
                const isTech = branch.director.wing === "tech";
                return (
                  <div
                    key={branch.director.id}
                    className="flex flex-col rounded-xl border border-white/10 bg-[#111111]/80 p-3"
                  >
                    <span
                      className={`font-mono-tech mb-2.5 text-[9px] tracking-[0.2em] uppercase ${
                        isTech ? "text-[#58E6FF]" : "text-[#FF6B1A]"
                      }`}
                    >
                      {isTech ? "TECH WING" : "NON-TECH WING"}
                    </span>

                    <OrgNodeButton
                      member={branch.director}
                      active={activeId === branch.director.id}
                      onSelect={(id) => handleSelectMember(id, true)}
                    />

                    <div
                      className={`mt-3 ml-3 space-y-2 border-l pl-3 ${
                        isTech ? "border-[#58E6FF]/30" : "border-[#FF6B1A]/30"
                      }`}
                    >
                      {branch.heads.map((head) => (
                        <OrgNodeButton
                          key={head.id}
                          member={head}
                          active={activeId === head.id}
                          onSelect={(id) => handleSelectMember(id, true)}
                          compact
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Spotlight Editorial Card with Interactive 3D-Tilt Pass */}
        <div
          ref={spotlightRef}
          className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#16161A] p-6 shadow-[0_32px_90px_rgba(0,0,0,0.6)] sm:p-10 lg:p-12"
        >
          {/* Faint oversized role watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden text-center select-none"
          >
            <span className="editorial-hero-heading block whitespace-nowrap text-[clamp(4.5rem,15vw,12rem)] text-white/[0.03]">
              {activeMember.shortTitle}
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Interactive 3D-Tilt Executive Pass Column */}
            <div className="lg:col-span-5" style={{ perspective: "1100px" }}>
              <div
                onMouseMove={handlePassMove}
                onMouseLeave={resetPassTilt}
                className="relative mx-auto max-w-sm rounded-2xl border border-white/20 bg-[#111111] p-3 shadow-2xl transition-transform duration-200 ease-out lg:max-w-md"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Dynamic Specular Sheen */}
                <div
                  className="pointer-events-none absolute inset-0 z-20 rounded-2xl opacity-50 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.16), transparent 55%)`,
                  }}
                />

                <div className="mb-2.5 flex items-center justify-between px-1">
                  <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] tracking-[0.18em] text-[#FF6B1A] uppercase">
                    <Sparkles className="h-3 w-3" />
                    INSPECT 3D PASS // {activeMember.order}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#A1A1AA]">
                    ACM UET-NC
                  </span>
                </div>

                <PortraitPlaceholder
                  key={activeMember.id}
                  portraitUrl={activeMember.portraitUrl}
                  alt={`${activeMember.name}, ${activeMember.title}`}
                  orderNumber={activeMember.order}
                  designationBadge={activeMember.shortTitle}
                  className="animate-profile-reveal relative aspect-[4/4.6] w-full rounded-xl"
                />
              </div>
            </div>

            {/* Details Column */}
            <div className="lg:col-span-7">
              <div key={activeMember.id} className="animate-profile-reveal">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`font-mono-tech rounded-full border px-3.5 py-1 text-[11px] tracking-[0.16em] uppercase ${activeAccent.badge}`}
                    >
                      {activeMember.tier} · {activeMember.wingLabel}
                    </span>
                    <span className="font-mono-tech rounded-full border border-white/15 bg-[#111111] px-3.5 py-1 text-[11px] tracking-[0.16em] text-[#F1F1F1]">
                      {activeMember.order} / {TEAM_MEMBERS.length}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Previous team member"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#111111] text-[#F1F1F1] transition-colors hover:border-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-[#111111]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Next team member"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#111111] text-[#F1F1F1] transition-colors hover:border-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-[#111111]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="font-mono-tech mt-6 text-xs tracking-[0.2em] text-[#FF6B1A] uppercase">
                  {activeMember.title}
                </p>
                <h3 className="font-display mt-1.5 text-4xl leading-none font-bold tracking-[-0.03em] text-[#F1F1F1] sm:text-5xl lg:text-6xl">
                  {activeMember.name}
                </h3>

                {(activeMember.instagramUrl ||
                  activeMember.instagramPostUrl) && (
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {activeMember.instagramUrl && (
                      <a
                        href={activeMember.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#111111] px-3.5 py-1.5 text-[11px] text-[#F1F1F1] transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
                      >
                        <AtSign className="h-3.5 w-3.5 text-[#FF6B1A]" />
                        <span>{activeMember.instagramHandle}</span>
                      </a>
                    )}
                    {activeMember.instagramPostUrl && (
                      <a
                        href={activeMember.instagramPostUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#111111] px-3.5 py-1.5 text-[11px] text-[#A1A1AA] transition-colors hover:border-white/40 hover:text-[#F1F1F1]"
                      >
                        <span>View announcement</span>
                        <ExternalLink className="h-3 w-3 text-[#FF6B1A]" />
                      </a>
                    )}
                  </div>
                )}

                <div className="my-6 h-px w-full bg-white/12" />

                <p className="text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
                  {activeMember.description}
                </p>

                <div className="mt-6">
                  <h4 className="font-mono-tech text-[10px] tracking-[0.22em] text-[#FF6B1A] uppercase">
                    KEY DUTIES
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activeMember.duties.map((duty, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A1A1AA] sm:text-sm"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B1A]" />
                        <span>{duty}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Chain of Command */}
                <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/10 pt-5">
                  {parentMember && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                        Reports to
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSelectMember(parentMember.id)}
                        className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#111111] px-3 py-1 text-[11px] text-[#F1F1F1] transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
                      >
                        <span>{parentMember.order}</span>
                        <span>·</span>
                        <span>{parentMember.shortTitle}</span>
                      </button>
                    </div>
                  )}

                  {directReportMembers.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                        Leads
                      </span>
                      {directReportMembers.map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => handleSelectMember(sub.id)}
                          className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#111111] px-3 py-1 text-[11px] text-[#F1F1F1] transition-colors hover:border-[#FF6B1A] hover:text-[#FF6B1A]"
                        >
                          <span className="text-[#FF6B1A]">{sub.order}</span>
                          <span>{sub.shortTitle}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Scrubber */}
              <div className="mt-7">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#A1A1AA] uppercase">
                    TOUR PROGRESS ({activeMember.order} OF {TEAM_MEMBERS.length})
                  </span>
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FF6B1A]">
                    PRECEDENCE ORDER
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-1 sm:grid-cols-[repeat(24,minmax(0,1fr))]">
                  {TEAM_MEMBERS.map((m) => {
                    const isCurrent = m.id === activeId;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleSelectMember(m.id)}
                        title={`${m.order}. ${m.title} — ${m.name}`}
                        aria-label={`Jump to ${m.order}. ${m.title}, ${m.name}`}
                        className={`h-2 rounded-full transition-all ${
                          isCurrent
                            ? "bg-[#FF6B1A] shadow-[0_0_10px_rgba(255,107,26,0.8)]"
                            : "bg-white/15 hover:bg-white/45"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Complete Filterable Ordered Roster Grid */}
        <div className="mt-16">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-white/12 pb-5 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[#FF6B1A] uppercase">
                COMPLETE DIRECTORY // PRECEDENCE 01–24
              </span>
              <h3 className="font-display mt-1.5 text-2xl font-semibold tracking-tight text-[#F1F1F1] sm:text-3xl">
                Executive Council, Directors &amp; Wing Heads
              </h3>
            </div>

            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
              {(
                [
                  { id: "all", label: `All (${TEAM_MEMBERS.length})` },
                  { id: "executive", label: "Executive" },
                  { id: "non-tech", label: "Non-Tech Wing" },
                  { id: "tech", label: "Tech Wing" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setWingFilter(tab.id)}
                  className={`font-mono-tech shrink-0 rounded-full border px-4 py-1.5 text-[11px] tracking-[0.12em] uppercase transition-all ${
                    wingFilter === tab.id
                      ? "border-[#F1F1F1] bg-[#F1F1F1] text-[#111111]"
                      : "border-white/15 bg-[#16161A] text-[#A1A1AA] hover:border-white/40 hover:text-[#F1F1F1]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {filteredRoster.map((member) => {
              const isSelected = member.id === activeId;
              return (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => handleSelectMember(member.id, true)}
                  className={`group flex flex-col rounded-xl border bg-[#16161A] p-2.5 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-[#FF6B1A] bg-[#1E1E24] shadow-[0_14px_34px_rgba(255,107,26,0.18)]"
                      : "border-white/10 hover:-translate-y-1 hover:border-white/35"
                  }`}
                >
                  <PortraitPlaceholder
                    portraitUrl={member.portraitUrl}
                    alt={`${member.name}, ${member.title}`}
                    orderNumber={member.order}
                    designationBadge={member.shortTitle}
                    compact
                    className="aspect-[4/4.5] w-full rounded-lg"
                  />
                  <div className="pt-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#FF6B1A]">
                        {member.order}
                      </span>
                      <span className="font-mono-tech truncate text-[9px] tracking-[0.12em] text-[#A1A1AA] uppercase">
                        {member.tier}
                      </span>
                    </div>
                    <h4 className="font-display mt-1 truncate text-sm font-semibold text-[#F1F1F1]">
                      {member.name}
                    </h4>
                    <p className="truncate text-[11px] text-[#A1A1AA]">
                      {member.title}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
