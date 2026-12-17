import React from "react";

interface AcmLogoProps {
  className?: string;
  size?: number;
  showSubgrid?: boolean;
}

/**
 * Geometric ACM-inspired diamond mark placeholder.
 * Replace with official chapter vector emblem when finalized.
 */
export function AcmLogo({
  className = "",
  size = 40,
  showSubgrid = false,
}: AcmLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ACM UET New Campus geometric emblem"
    >
      <defs>
        <linearGradient
          id="acmDiamondGrad"
          x1="8"
          y1="8"
          x2="56"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#58E6FF" />
          <stop offset="52%" stopColor="#009CDE" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        <linearGradient
          id="acmDiamondFill"
          x1="32"
          y1="6"
          x2="32"
          y2="58"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#009CDE" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0C1424" stopOpacity="0.72" />
        </linearGradient>
      </defs>

      {/* Outer geometric ACM diamond */}
      <path
        d="M32 4L60 32L32 60L4 32L32 4Z"
        fill="url(#acmDiamondFill)"
        stroke="url(#acmDiamondGrad)"
        strokeWidth="1.6"
      />

      {/* Inner beveled diamond lattice */}
      <path
        d="M32 11L53 32L32 53L11 32L32 11Z"
        stroke="rgba(245, 247, 250, 0.25)"
        strokeWidth="1"
      />

      {showSubgrid && (
        <>
          <line
            x1="32"
            y1="4"
            x2="32"
            y2="60"
            stroke="rgba(88, 230, 255, 0.22)"
            strokeWidth="0.75"
          />
          <line
            x1="4"
            y1="32"
            x2="60"
            y2="32"
            stroke="rgba(88, 230, 255, 0.22)"
            strokeWidth="0.75"
          />
        </>
      )}

      {/* Minimalist ACM letterform glyph inside diamond */}
      <text
        x="32"
        y="35.5"
        textAnchor="middle"
        fill="#F5F7FA"
        fontSize="12.5"
        fontWeight="700"
        letterSpacing="1.6"
        style={{ fontFamily: "var(--font-space-grotesk), sans-serif" }}
      >
        acm
      </text>

      {/* Cardinal precision nodes */}
      <circle cx="32" cy="4" r="1.7" fill="#58E6FF" />
      <circle cx="60" cy="32" r="1.7" fill="#009CDE" />
      <circle cx="32" cy="60" r="1.7" fill="#6366F1" />
      <circle cx="4" cy="32" r="1.7" fill="#58E6FF" />
    </svg>
  );
}
