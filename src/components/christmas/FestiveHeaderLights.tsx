'use client';

import { useChristmasTheme } from './ChristmasContext';

export default function FestiveHeaderLights() {
  const { festiveEnabled } = useChristmasTheme();
  if (!festiveEnabled) return null;

  return (
    <svg
      aria-hidden="true"
      width="100%"
      height="24"
      className="pointer-events-none absolute top-full inset-x-0 -mt-1 z-20"
    >
      <defs>
        <pattern id="arka-garland" width="180" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 3Q90 20 180 3" fill="none" stroke="#12513e" strokeWidth="2" />
          <path fill="#157451" d="M0 4Q9 -1 20 2L15 5 22 9Q10 11 0 4M180 4Q171 -1 160 2L165 5 158 9Q170 11 180 4"/>
          <path fill="#be1932" d="M0 1a4 4 0 0 1 0 8M180 1a4 4 0 0 0 0 8"/>
          {['#d5223b', '#ffc44d', '#139c70', '#ffc44d', '#d5223b'].map((color, i) => (
            <g key={i} transform={`translate(${30 + i * 30} ${11.5 - (i - 2) ** 2 * 0.95})`}>
              <path d="M-2 0h4v4h-4z" fill="#80562c" />
              <g className="arka-twinkle" style={{ animationDelay: `-${i * 0.55}s` }}>
                <circle cy="6" r="6" fill={color} opacity=".18" />
                {i === 2 ? (
                  <path d="M0 0L2 4 7 5 3 8 4 13 0 10-4 13-3 8-7 5-2 4Z" fill="#ffd36a" stroke="#b27b22" strokeWidth=".7"/>
                ) : (
                  <>
                    <circle cy="6" r="4" fill={color} stroke="#fff2cd" strokeWidth=".7"/>
                    <circle cx="-1" cy="5" r="1" fill="white"/>
                  </>
                )}
              </g>
            </g>
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="24" fill="url(#arka-garland)" />
    </svg>
  );
}
