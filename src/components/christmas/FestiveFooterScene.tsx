'use client';

import React from 'react';
import { Snowflake } from 'lucide-react';
import { useChristmasTheme } from './ChristmasContext';

export default function FestiveFooterScene() {
  const { festiveEnabled } = useChristmasTheme();
  if (!festiveEnabled) return null;

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden border-t border-zinc-200/80 bg-gradient-to-b from-white via-zinc-50/60 to-[#FDF6EE]/70 select-none"
    >
      {/* Editorial Greeting Strip */}
      <div className="xl:max-w-[1280px] xl:mx-auto px-4 lg:px-10 pt-7 pb-2 flex flex-col sm:flex-row items-center justify-between gap-3 relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-solar/25 bg-white/90 px-3.5 py-1 shadow-xs">
          <Snowflake className="h-3.5 w-3.5 text-solar" />
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#09090B] font-semibold">
            Season&apos;s Greetings · Merry Christmas 2026
          </span>
        </div>
        <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-zinc-500 text-center sm:text-right">
          Wishing your brand warmth, growth &amp; a scalable New Year
        </p>
      </div>

      {/* Minimalist Architectural Winter & Pine Vector Skyline */}
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="w-full h-16 sm:h-20 lg:h-24 block"
      >
        {/* Subtle distant snow hills */}
        <path
          d="M0,72 Q220,44 460,68 T960,60 T1440,70 L1440,96 L0,96 Z"
          fill="#F4F4F5"
        />
        <path
          d="M0,80 Q320,58 640,78 T1220,70 T1440,82 L1440,96 L0,96 Z"
          fill="#E4E4E7"
          opacity="0.65"
        />

        {/* Geometric Pine Trees (Left cluster) */}
        <g fill="#18181B" opacity="0.12">
          <polygon points="85,30 64,78 106,78" />
          <polygon points="122,42 105,80 139,80" />
          <polygon points="154,50 141,82 167,82" />
        </g>

        {/* Geometric Pine Trees (Center-right cluster) */}
        <g fill="#18181B" opacity="0.10">
          <polygon points="1180,44 1162,80 1198,80" />
          <polygon points="1222,26 1198,78 1246,78" />
          <polygon points="1265,46 1248,80 1282,80" />
          <polygon points="1340,36 1320,78 1360,78" />
        </g>

        {/* Solar & Gold Ornament Accents on Pines */}
        <circle cx="85" cy="27" r="3" fill="#E8742C" />
        <circle cx="122" cy="39" r="2.2" fill="#D9A760" />
        <circle cx="1222" cy="23" r="3.2" fill="#E8742C" />
        <circle cx="1340" cy="33" r="2.5" fill="#D9A760" />

        {/* Minimalist 4-point Stars in the Sky */}
        <g fill="#D9A760" opacity="0.85">
          <path d="M260,18 L262,24 L268,26 L262,28 L260,34 L258,28 L252,26 L258,24 Z" />
          <path d="M720,14 L722,21 L729,23 L722,25 L720,32 L718,25 L711,23 L718,21 Z" />
          <path d="M1040,22 L1041.5,26.5 L1046,28 L1041.5,29.5 L1040,34 L1038.5,29.5 L1034,28 L1038.5,26.5 Z" />
        </g>
        <g fill="#E8742C" opacity="0.75">
          <circle cx="430" cy="26" r="1.8" />
          <circle cx="910" cy="20" r="1.8" />
          <circle cx="1385" cy="22" r="2" />
        </g>
      </svg>
    </div>
  );
}
