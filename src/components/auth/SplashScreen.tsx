import React, { useEffect, useState } from 'react';
import { MindShieldLogo } from '../brand/MindShieldLogo';

interface SplashScreenProps {
  onComplete: () => void;
  durationMs?: number;
}

export function SplashScreen({ onComplete, durationMs = 2100 }: SplashScreenProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const totalWait = prefersReduced ? 900 : durationMs;

    const fadeTimer = window.setTimeout(() => {
      setExiting(true);
    }, Math.max(400, totalWait - 280));

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, totalWait);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [durationMs, onComplete]);

  return (
    <div
      role="region"
      aria-label="MindShield startup splash"
      onClick={onComplete}
      className={`min-h-screen w-full flex flex-col items-center justify-between px-6 py-12 bg-gradient-to-b from-[#172338] via-[#1D2B46] to-[#24324A] text-white select-none cursor-pointer transition-opacity duration-300 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Top spacer for optical centering */}
      <div className="h-8 flex items-center justify-end w-full max-w-md">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onComplete();
          }}
          className="min-h-[40px] px-3 rounded-[12px] text-xs font-semibold text-white/65 hover:text-white transition-colors"
        >
          Continue
        </button>
      </div>

      {/* Centered Brand Lockup */}
      <div className="flex flex-col items-center text-center max-w-xs">
        <div className="animate-splash-logo">
          <MindShieldLogo size="xl" variant="dark" showGlow />
        </div>

        <h1 className="animate-splash-title mt-7 text-[32px] font-extrabold tracking-tight text-white leading-tight">
          MindShield
        </h1>

        <div className="animate-splash-tagline mt-3 space-y-1.5">
          <p className="text-[17px] font-semibold text-[#E9E5FF] leading-snug">
            Make space for yourself.
          </p>
          <p className="text-sm text-white/80 leading-relaxed">
            Your well-being matters, too.
          </p>
        </div>
      </div>

      {/* Bottom gentle purpose caption */}
      <div className="animate-splash-tagline pb-safe text-center space-y-3">
        <div className="w-12 h-1 rounded-full bg-white/15 mx-auto overflow-hidden" aria-hidden="true">
          <div className="h-full w-2/3 rounded-full bg-[#7FD1AA]" />
        </div>
        <p className="text-xs font-medium tracking-wide text-white/75">
          Supporting healthier study habits
        </p>
      </div>
    </div>
  );
}
