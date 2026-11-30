import React, { useEffect, useRef, useState } from 'react';
import { MindShieldLogo } from '../brand/MindShieldLogo';

interface SplashScreenProps {
  onComplete: () => void;
  durationMs?: number;
}

export function SplashScreen({ onComplete, durationMs = 2650 }: SplashScreenProps) {
  const [exiting, setExiting] = useState(false);
  const onCompleteRef = useRef(onComplete);
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const totalWait = prefersReduced ? 2000 : Math.max(2200, durationMs);
    const fadeDuration = prefersReduced ? 150 : 450;
    const fadeStart = Math.max(1400, totalWait - fadeDuration);

    const fadeTimer = window.setTimeout(() => {
      setExiting(true);
    }, fadeStart);

    const doneTimer = window.setTimeout(() => {
      if (!hasCompletedRef.current) {
        hasCompletedRef.current = true;
        onCompleteRef.current();
      }
    }, totalWait);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
  }, [durationMs]);

  return (
    <div
      role="region"
      aria-label="MindShield startup splash"
      className={`h-[100dvh] min-h-[100dvh] w-full overflow-hidden flex flex-col items-center justify-between px-6 pt-[max(2rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] bg-gradient-to-b from-[#172338] via-[#1D2B46] to-[#24324A] text-white select-none transition-opacity duration-[450ms] ease-out ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {/* Top optical spacer */}
      <div className="h-6 w-full shrink-0" aria-hidden="true" />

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
            Your well-being matters too.
          </p>
        </div>
      </div>

      {/* Bottom gentle purpose caption */}
      <div className="animate-splash-tagline text-center space-y-3 shrink-0">
        <div
          className="w-12 h-1 rounded-full bg-white/15 mx-auto overflow-hidden"
          aria-hidden="true"
        >
          <div className="h-full w-2/3 rounded-full bg-[#7FD1AA]" />
        </div>
        <p className="text-xs font-medium tracking-wide text-white/75">
          Supporting healthier study habits
        </p>
      </div>
    </div>
  );
}
