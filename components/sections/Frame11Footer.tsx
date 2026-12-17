"use client";

import React from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/acm-data";
import { AcmLogo } from "@/components/AcmLogo";
import { useAcmExperience } from "@/components/SmoothScrollProvider";

export function Frame11Footer() {
  const { scrollTo, openActionLink } = useAcmExperience();

  const socialItems = [
    {
      label: "LinkedIn",
      href: SITE_CONFIG.socialLinks.linkedin,
      field: "SITE_CONFIG.socialLinks.linkedin",
    },
    {
      label: "Instagram",
      href: SITE_CONFIG.socialLinks.instagram,
      field: "SITE_CONFIG.socialLinks.instagram",
    },
    {
      label: "Facebook",
      href: SITE_CONFIG.socialLinks.facebook,
      field: "SITE_CONFIG.socialLinks.facebook",
    },
    {
      label: SITE_CONFIG.socialLinks.emailDisplay,
      href: SITE_CONFIG.socialLinks.email,
      field: "SITE_CONFIG.socialLinks.email",
    },
  ];

  return (
    <footer className="relative z-30 overflow-hidden bg-[#111111] pt-20 pb-12 text-[#F1F1F1] sm:pt-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Giant Editorial Closing Statement */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h2 className="editorial-hero-heading text-[clamp(3.2rem,8vw,6.8rem)] text-[#F1F1F1]">
                COMPUTING
                <br />
                <span className="text-[#FF6B1A]">TOGETHER.</span>
              </h2>
            </div>

            <div className="mt-10 flex items-center gap-4 lg:mt-0">
              <AcmLogo size={46} />
              <div>
                <p className="font-display text-sm font-semibold tracking-wider text-[#F1F1F1]">
                  {SITE_CONFIG.shortName}
                </p>
                <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#A1A1AA] uppercase">
                  {SITE_CONFIG.departmentLine} · KSK
                </p>
              </div>
            </div>
          </div>

          {/* Right: Clean Structured Columns */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h3 className="editorial-hero-heading text-[clamp(2.4rem,5vw,4.2rem)] text-[#F1F1F1]">
                PRESENTATIONS, EVENTS &amp; CODE.
              </h3>

              <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-3">
                <div>
                  <p className="font-mono-tech mb-3 text-[11px] tracking-[0.18em] text-[#FF6B1A] uppercase">
                    Explore
                  </p>
                  <ul className="space-y-2">
                    {NAV_LINKS.map((link) => (
                      <li key={link.href}>
                        <button
                          type="button"
                          onClick={() => scrollTo(link.href)}
                          className="editorial-underline text-sm text-[#D4D4D8] hover:text-[#F1F1F1]"
                        >
                          {link.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="font-mono-tech mb-3 text-[11px] tracking-[0.18em] text-[#FF6B1A] uppercase">
                    Connect
                  </p>
                  <ul className="space-y-2">
                    {socialItems.map((item) => (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() =>
                            openActionLink(item.href, {
                              title: `Connect — ${item.label}`,
                              description:
                                "This social/contact link uses an editable placeholder until official chapter handles are confirmed.",
                              configField: item.field,
                            })
                          }
                          className="editorial-underline inline-flex items-center gap-1 text-left text-sm text-[#D4D4D8] hover:text-[#F1F1F1]"
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight className="h-3 w-3 text-[#FF6B1A]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <p className="font-mono-tech mb-3 text-[11px] tracking-[0.18em] text-[#FF6B1A] uppercase">
                    Campus
                  </p>
                  <p className="text-sm leading-relaxed text-[#A1A1AA]">
                    {SITE_CONFIG.institutionFull}
                  </p>
                  <button
                    type="button"
                    onClick={() => scrollTo(0)}
                    className="group mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#F1F1F1] uppercase transition-all hover:border-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-[#111111]"
                  >
                    <span>Top</span>
                    <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Signature */}
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/12 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#A1A1AA] sm:text-sm">
            © {SITE_CONFIG.officialTermPlaceholder} {SITE_CONFIG.fullName} — UET
            New Campus.
          </p>
          <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#A1A1AA] uppercase">
            {SITE_CONFIG.locationTag} {"//"} BUILT BY STUDENTS
          </span>
        </div>
      </div>
    </footer>
  );
}
