'use client';

import React from 'react';
import { useChristmasTheme } from './ChristmasContext';

const BULBS = [
  { x: 40, y: 9, color: '#E8742C', delay: '0s' },
  { x: 110, y: 12, color: '#D9A760', delay: '0.6s' },
  { x: 180, y: 8, color: '#15803D', delay: '1.2s' },
  { x: 250, y: 12, color: '#DC2626', delay: '0.3s' },
  { x: 320, y: 9, color: '#E8742C', delay: '0.9s' },
  { x: 390, y: 12, color: '#D9A760', delay: '1.5s' },
  { x: 460, y: 8, color: '#15803D', delay: '0.4s' },
  { x: 530, y: 12, color: '#E8742C', delay: '1.0s' },
  { x: 600, y: 9, color: '#DC2626', delay: '0.7s' },
  { x: 670, y: 12, color: '#D9A760', delay: '1.4s' },
  { x: 740, y: 8, color: '#15803D', delay: '0.2s' },
  { x: 810, y: 12, color: '#E8742C', delay: '1.1s' },
  { x: 880, y: 9, color: '#D9A760', delay: '0.5s' },
  { x: 950, y: 12, color: '#DC2626', delay: '1.3s' },
  { x: 1020, y: 8, color: '#E8742C', delay: '0.1s' },
  { x: 1090, y: 12, color: '#D9A760', delay: '0.8s' },
  { x: 1160, y: 9, color: '#15803D', delay: '1.6s' },
  { x: 1230, y: 12, color: '#E8742C', delay: '0.3s' },
  { x: 1300, y: 8, color: '#DC2626', delay: '1.1s' },
  { x: 1370, y: 12, color: '#D9A760', delay: '0.4s' },
];

export default function FestiveHeaderLights({ isOverHero = false }: { isOverHero?: boolean }) {
  const { festiveEnabled } = useChristmasTheme();
  if (!festiveEnabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 inset-x-0 z-20 h-4 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 18"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <defs>
          <filter id="arka-bulb-glow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Minimalist scalloped metallic wire */}
        <path
          d="M0,2 Q70,14 140,2 T280,2 T420,2 T560,2 T700,2 T840,2 T980,2 T1120,2 T1260,2 T1400,2 T1440,5"
          fill="none"
          stroke={isOverHero ? 'rgba(255,255,255,0.28)' : 'rgba(9,9,11,0.12)'}
          strokeWidth="0.9"
        />

        {/* Twinkling micro-ornament bulbs */}
        {BULBS.map((b, idx) => (
          <g key={idx} filter="url(#arka-bulb-glow)">
            <circle
              cx={b.x}
              cy={b.y}
              r={idx % 3 === 0 ? 2.6 : 2.1}
              fill={b.color}
              className="arka-twinkle"
              style={{ animationDelay: b.delay }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
