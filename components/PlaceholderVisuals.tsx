"use client";

import React, { useState } from "react";
import { Aperture, Camera, User } from "lucide-react";

interface EditorialPhotoPlaceholderProps {
  imageUrl?: string | null;
  label: string;
  alt: string;
  metaTag?: string;
  subLabel?: string;
  className?: string;
  accent?: "blue" | "cyan" | "indigo";
  lazy?: boolean;
}

/**
 * Editorial media frame.
 * Renders a graded photograph when `imageUrl` is supplied (with graceful fallback),
 * or a minimal placeholder slot.
 */
export function EditorialPhotoPlaceholder({
  imageUrl,
  label,
  alt,
  metaTag = "MEDIA SLOT",
  subLabel,
  className = "",
  accent = "blue",
  lazy = true,
}: EditorialPhotoPlaceholderProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const accentGlow =
    accent === "cyan"
      ? "rgba(88, 230, 255, 0.12)"
      : accent === "indigo"
        ? "rgba(255, 107, 26, 0.14)"
        : "rgba(255, 107, 26, 0.12)";

  if (imageUrl && !imgFailed) {
    return (
      <div
        className={`group relative overflow-hidden bg-[#18181B] ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={alt}
          loading={lazy ? "lazy" : "eager"}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover brightness-[0.88] contrast-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.05] group-hover:brightness-[0.96]"
        />

        <div
          className="pointer-events-none absolute inset-0 mix-blend-screen opacity-25"
          style={{
            background: `radial-gradient(circle at 75% 20%, ${accentGlow}, transparent 65%)`,
          }}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/75 via-transparent to-[#111111]/20" />

        {/* Top coordinate pill */}
        <div className="pointer-events-none absolute inset-x-3 top-3 z-10 flex items-center justify-between gap-2">
          <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#111111]/75 px-2.5 py-0.5 text-[9px] tracking-[0.14em] text-[#F1F1F1] uppercase backdrop-blur-sm">
            {metaTag}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`group relative overflow-hidden border border-white/12 bg-[#16161A] ${className}`}
      role="img"
      aria-label={alt}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-85 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 50% 42%, ${accentGlow}, transparent 68%)`,
        }}
      />

      <div className="relative z-10 flex items-center justify-between px-4 pt-4">
        <span className="font-mono-tech inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] text-[#FF6B1A] uppercase">
          <Camera className="h-3 w-3 stroke-[1.5]" />
          {metaTag}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B1A]" />
      </div>

      <div className="relative z-10 flex h-[calc(100%-3rem)] flex-col items-center justify-center px-6 py-8 text-center">
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#111111] text-[#FF6B1A] transition-transform duration-500 group-hover:scale-105">
          <Aperture className="h-5 w-5 stroke-[1.4]" />
        </div>
        <p className="font-mono-tech max-w-[26ch] text-[11px] leading-relaxed tracking-[0.12em] text-[#F1F1F1]/85 uppercase">
          {label}
        </p>
        {subLabel && (
          <p className="mt-1.5 max-w-[32ch] text-xs text-[#A1A1AA]">
            {subLabel}
          </p>
        )}
      </div>
    </div>
  );
}

interface PortraitPlaceholderProps {
  portraitUrl?: string | null;
  alt: string;
  orderNumber?: string;
  designationBadge?: string;
  className?: string;
  compact?: boolean;
}

/**
 * Editorial portrait frame with subtle dark vignette and rounded pill metadata.
 */
export function PortraitPlaceholder({
  portraitUrl,
  alt,
  orderNumber = "01",
  designationBadge = "[MEMBER PORTRAIT]",
  className = "",
  compact = false,
}: PortraitPlaceholderProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (portraitUrl && !imgFailed) {
    return (
      <div
        className={`group relative overflow-hidden bg-[#18181B] ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={portraitUrl}
          alt={alt}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent" />
        {!compact && (
          <div className="pointer-events-none absolute inset-x-3 bottom-3 z-10 flex items-center justify-between gap-2">
            <span className="font-mono-tech rounded-full border border-white/20 bg-[#111111]/80 px-2.5 py-0.5 text-[10px] tracking-[0.14em] text-[#FF6B1A] backdrop-blur-sm">
              {orderNumber}
            </span>
            <span className="font-mono-tech rounded-full border border-white/20 bg-[#111111]/80 px-2.5 py-0.5 text-[10px] tracking-[0.12em] text-[#F1F1F1] backdrop-blur-sm">
              {designationBadge}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`group relative overflow-hidden border border-white/15 bg-[#16161A] ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="relative z-10 flex items-center justify-between px-4 pt-4">
        <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#FF6B1A]">
          PROFILE // {orderNumber}
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#111111] via-[#111111]/80 to-transparent px-4 pt-10 pb-4">
        <div className="flex items-center gap-2 text-[#F1F1F1]">
          <User className="h-3.5 w-3.5 shrink-0 text-[#FF6B1A]" />
          <span className="font-mono-tech truncate text-[11px] tracking-[0.12em] uppercase">
            {designationBadge}
          </span>
        </div>
      </div>
    </div>
  );
}
