"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ArrowUpRight, FileCode2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface PlaceholderDialogState {
  title: string;
  description: string;
  configField: string;
}

interface ScrollContextValue {
  scrollTo: (target: string | number) => void;
  openActionLink: (
    href: string,
    fallbackInfo: PlaceholderDialogState
  ) => void;
  reducedMotion: boolean;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollTo: () => {},
  openActionLink: () => {},
  reducedMotion: false,
});

export function useAcmExperience() {
  return useContext(ScrollContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [dialog, setDialog] = useState<PlaceholderDialogState | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    if (mediaQuery.matches) {
      ScrollTrigger.refresh();
      return () => {
        mediaQuery.removeEventListener("change", updatePreference);
      };
    }

    const lenis = new Lenis({
      duration: 1.18,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      mediaQuery.removeEventListener("change", updatePreference);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | number) => {
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, {
          offset: typeof target === "number" ? 0 : -48,
          duration: 1.25,
        });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "auto" });
      } else {
        const el = document.querySelector(target);
        el?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      }
    },
    [reducedMotion]
  );

  const openActionLink = useCallback(
    (href: string, fallbackInfo: PlaceholderDialogState) => {
      const isPlaceholder =
        !href ||
        href.startsWith("#") ||
        href.includes("placeholder");

      if (isPlaceholder) {
        setDialog(fallbackInfo);
        return;
      }

      if (href.startsWith("mailto:")) {
        window.location.href = href;
      } else {
        window.open(href, "_blank", "noopener,noreferrer");
      }
    },
    []
  );

  return (
    <ScrollContext.Provider value={{ scrollTo, openActionLink, reducedMotion }}>
      {children}

      {/* Editable link notice dialog for unconfigured chapter URLs */}
      {dialog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070D]/80 px-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="placeholder-dialog-title"
          onClick={() => setDialog(null)}
        >
          <div
            className="relative w-full max-w-md border border-[#58E6FF]/30 bg-[#0C1424] p-6 shadow-2xl shadow-[#009CDE]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDialog(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center border border-[#94C5FF]/20 text-[#94A3B8] transition-colors hover:border-[#58E6FF]/60 hover:text-[#F5F7FA]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono-tech inline-flex items-center gap-2 text-[11px] tracking-[0.2em] text-[#58E6FF] uppercase">
              <FileCode2 className="h-3.5 w-3.5" />
              EDITABLE CHAPTER LINK
            </span>

            <h3
              id="placeholder-dialog-title"
              className="font-display mt-3 text-2xl font-semibold tracking-tight text-[#F5F7FA]"
            >
              {dialog.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
              {dialog.description}
            </p>

            <div className="mt-4 border border-[#94C5FF]/15 bg-[#05070D]/80 px-3.5 py-2.5">
              <p className="font-mono-tech text-[11px] text-[#94A3B8]">
                Config field:{" "}
                <span className="text-[#58E6FF]">{dialog.configField}</span>
              </p>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDialog(null)}
                className="inline-flex items-center gap-2 border border-[#009CDE]/50 bg-[#009CDE]/15 px-4 py-2 text-xs font-medium tracking-wider text-[#F5F7FA] uppercase transition-colors hover:bg-[#009CDE]/30"
              >
                Got it
                <ArrowUpRight className="h-3.5 w-3.5 text-[#58E6FF]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </ScrollContext.Provider>
  );
}
