"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/acm-data";
import { AcmLogo } from "@/components/AcmLogo";
import { useAcmExperience } from "@/components/SmoothScrollProvider";

export function Navbar() {
  const { scrollTo, openActionLink } = useAcmExperience();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    scrollTo(href);
  };

  const handleJoin = () => {
    setMenuOpen(false);
    openActionLink(SITE_CONFIG.joinUrl, {
      title: "Join ACM UET New Campus",
      description:
        "This CTA is wired to an editable placeholder destination. Update the official membership registration URL in lib/acm-data.ts once open for the term.",
      configField: "SITE_CONFIG.joinUrl",
    });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/10 bg-[#111111]/75 py-3 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        {/* Top scroll progress hairline */}
        <div
          className="pointer-events-none absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#FF6B1A] via-[#009CDE] to-[#58E6FF] transition-[width] duration-75"
          style={{ width: `${progress * 100}%` }}
        />

        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          {/* Left: Brand Logo + Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick("#hero")}
            className="group flex items-center gap-3 text-left focus:outline-none"
          >
            <AcmLogo
              size={scrolled ? 32 : 36}
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-display text-sm font-semibold tracking-[0.06em] text-[#F1F1F1] transition-colors group-hover:text-[#FF6B1A]">
                {SITE_CONFIG.shortName}
              </span>
              <span className="font-mono-tech hidden text-[9px] tracking-[0.2em] text-[#A1A1AA] sm:block">
                UET NEW CAMPUS
              </span>
            </div>
          </button>

          {/* Center: Clean Editorial Links (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="group relative py-1 text-xs font-medium tracking-[0.06em] text-[#D4D4D8] transition-colors hover:text-[#F1F1F1]"
              >
                <span>{item.label}</span>
                <span className="absolute right-0 bottom-0 left-0 h-[1px] origin-left scale-x-0 bg-[#FF6B1A] transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            ))}
          </nav>

          {/* Right: Glowing Pill CTA + Circular Menu Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleJoin}
              className="group relative inline-flex h-10 items-center gap-2 rounded-full border border-[#FF6B1A]/45 bg-[#1B1026]/85 px-4 text-xs font-medium tracking-wide text-[#F1F1F1] shadow-[0_0_24px_rgba(255,107,26,0.22)] backdrop-blur-md transition-all duration-300 hover:scale-[1.03] hover:border-[#FF6B1A] hover:shadow-[0_0_30px_rgba(255,107,26,0.42)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FF6B1A]" />
              <span>Join ACM</span>
              <span className="rounded-full bg-[#FF6B1A] px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#111111]">
                26–27
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#111111]/70 text-[#F1F1F1] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#F1F1F1] hover:bg-[#F1F1F1] hover:text-[#111111]"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Overlay Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#111111] px-6 py-6 text-[#F1F1F1] sm:px-10 lg:px-16 lg:py-8"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation Overlay"
        >
          {/* Top Bar inside Drawer */}
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
            <div className="flex items-center gap-3">
              <AcmLogo size={34} />
              <span className="font-mono-tech text-xs tracking-[0.2em] text-[#A1A1AA] uppercase">
                CHAPTER DIRECTORY
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-[#F1F1F1] transition-all duration-300 hover:rotate-90 hover:border-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-[#111111]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Giant Editorial Links */}
          <div className="mx-auto my-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 py-10 lg:grid-cols-12 lg:items-end">
            <nav
              aria-label="Full Screen Navigation"
              className="flex flex-col lg:col-span-8"
            >
              {NAV_LINKS.map((item, idx) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className="group flex items-baseline justify-between border-b border-white/12 py-3 text-left transition-colors hover:border-[#FF6B1A] sm:py-4"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono-tech text-xs text-[#FF6B1A]">
                      0{idx + 1}
                    </span>
                    <span className="editorial-hero-heading text-4xl text-[#F1F1F1] transition-transform duration-300 group-hover:translate-x-3 group-hover:text-[#FF6B1A] sm:text-6xl lg:text-7xl">
                      {item.label}
                    </span>
                  </div>
                  <ArrowUpRight className="h-6 w-6 text-[#A1A1AA] transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#FF6B1A]" />
                </button>
              ))}
            </nav>

            <div className="flex flex-col gap-6 border-t border-white/12 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#FF6B1A] uppercase">
                  CHAPTER HEADQUARTERS
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">
                  {SITE_CONFIG.departmentLine}
                  <br />
                  {SITE_CONFIG.institutionFull}
                </p>
              </div>

              <div>
                <p className="font-mono-tech text-[10px] tracking-[0.22em] text-[#A1A1AA] uppercase">
                  WRITE TO US
                </p>
                <a
                  href={SITE_CONFIG.socialLinks.email}
                  className="editorial-underline mt-1 text-base font-medium text-[#F1F1F1]"
                >
                  {SITE_CONFIG.socialLinks.emailDisplay}
                </a>
              </div>

              <button
                type="button"
                onClick={handleJoin}
                className="inline-flex w-fit items-center gap-2 rounded-full bg-[#FF6B1A] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#111111] uppercase transition-transform duration-300 hover:scale-105"
              >
                <span>Join ACM UET NC</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between border-t border-white/10 pt-4 text-xs text-[#A1A1AA]">
            <span>{SITE_CONFIG.fullName}</span>
            <span className="font-mono-tech">TERM {SITE_CONFIG.officialTermPlaceholder}</span>
          </div>
        </div>
      )}
    </>
  );
}
