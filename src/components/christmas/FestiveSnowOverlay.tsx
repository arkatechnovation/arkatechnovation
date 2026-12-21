'use client';

import React, { useEffect, useRef } from 'react';
import { Snowflake, Sparkles } from 'lucide-react';
import { useChristmasTheme } from './ChristmasContext';

interface Particle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  driftPhase: number;
  driftAmp: number;
  opacity: number;
  color: string;
  isStar: boolean;
  rotation: number;
  rotSpeed: number;
}

const PALETTE = [
  'rgba(161, 161, 170, 0.55)', // Frosted slate (visible on white)
  'rgba(217, 167, 96, 0.55)',  // ARKA Gold
  'rgba(232, 116, 44, 0.35)',  // ARKA Solar
  'rgba(113, 113, 122, 0.40)', // Muted zinc
];

export default function FestiveSnowOverlay() {
  const { festiveEnabled, toggleFestive } = useChristmasTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!festiveEnabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isVisible = !document.hidden;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Keep particle count light and proportional to viewport width
    const count = width < 640 ? 24 : width < 1280 ? 38 : 52;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.8 + Math.random() * 2.8,
      speedY: 0.45 + Math.random() * 0.75,
      speedX: (Math.random() - 0.5) * 0.25,
      driftPhase: Math.random() * Math.PI * 2,
      driftAmp: 0.2 + Math.random() * 0.45,
      opacity: 0.45 + Math.random() * 0.45,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      isStar: Math.random() > 0.78,
      rotation: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.015,
    }));

    const drawCrystal = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 1;
      ctx.globalAlpha = p.opacity;

      const r = p.radius * 1.45;
      for (let i = 0; i < 3; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-r, 0);
        ctx.lineTo(r, 0);
        ctx.stroke();
      }
      ctx.restore();
    };

    const tick = () => {
      if (isVisible) {
        ctx.clearRect(0, 0, width, height);

        for (const p of particles) {
          p.driftPhase += 0.015;
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(p.driftPhase) * p.driftAmp;
          p.rotation += p.rotSpeed;

          if (p.y > height + 12) {
            p.y = -12;
            p.x = Math.random() * width;
          }
          if (p.x > width + 12) p.x = -12;
          if (p.x < -12) p.x = width + 12;

          if (p.isStar) {
            drawCrystal(p);
          } else {
            ctx.save();
            ctx.globalAlpha = p.opacity;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }
      animationId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
    };

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);
    animationId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [festiveEnabled]);

  return (
    <>
      {festiveEnabled && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="fixed inset-0 z-[850] pointer-events-none select-none"
        />
      )}

      {/* Subtle Editorial Festive Mode Toggle */}
      <button
        type="button"
        onClick={toggleFestive}
        aria-label={festiveEnabled ? 'Disable Christmas theme effects' : 'Enable Christmas theme effects'}
        title={festiveEnabled ? 'Christmas Theme: On (click to pause)' : 'Christmas Theme: Off (click to enable)'}
        className={`fixed bottom-4 left-4 z-[880] inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] shadow-sm backdrop-blur-md transition-all duration-300 cursor-pointer ${
          festiveEnabled
            ? 'border-solar/30 bg-white/90 text-[#09090B] hover:border-solar hover:bg-white'
            : 'border-zinc-200 bg-white/80 text-zinc-500 hover:text-[#09090B] hover:border-zinc-300'
        }`}
      >
        {festiveEnabled ? (
          <Snowflake className="h-3.5 w-3.5 text-solar animate-spin" style={{ animationDuration: '9s' }} />
        ) : (
          <Sparkles className="h-3.5 w-3.5 text-zinc-400" />
        )}
        <span className="hidden sm:inline">{festiveEnabled ? 'Holiday Mode' : 'Holiday Off'}</span>
      </button>
    </>
  );
}
