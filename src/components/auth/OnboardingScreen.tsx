import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { MindShieldLogo } from '../brand/MindShieldLogo';
import {
  SlidePatternsIllustration,
  SlideSupportIllustration,
  SlideWorkloadIllustration,
} from '../onboarding/OnboardingIllustrations';

interface OnboardingScreenProps {
  onFinish: () => void;
}

const SLIDES = [
  {
    id: 'patterns',
    headline: 'Your well-being, in perspective.',
    description:
      'Notice patterns in your sleep, screen time, and study habits before they begin to feel overwhelming.',
    accentBg: 'bg-[#E9E5FF]/35',
    Illustration: SlidePatternsIllustration,
  },
  {
    id: 'workload',
    headline: 'Your workload, made clearer.',
    description:
      'Keep track of deadlines, spot busy weeks, and break big tasks into more manageable steps.',
    accentBg: 'bg-[#E3F0FC]/45',
    Illustration: SlideWorkloadIllustration,
  },
  {
    id: 'support',
    headline: 'Small steps can make a difference.',
    description:
      'Receive gentle, personalized reminders that help you create healthier habits and make room for rest.',
    accentBg: 'bg-[#DDF5E9]/45',
    Illustration: SlideSupportIllustration,
  },
];

export function OnboardingScreen({ onFinish }: OnboardingScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);

  const slide = SLIDES[currentIndex];
  const Illustration = slide.Illustration;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === SLIDES.length - 1;

  const goNext = () => {
    if (isLast) {
      onFinish();
    } else {
      setCurrentIndex((prev) => Math.min(SLIDES.length - 1, prev + 1));
    }
  };

  const goBack = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev < SLIDES.length - 1 ? prev + 1 : prev));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    pointerStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (pointerStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? pointerStartX.current;
    const delta = endX - pointerStartX.current;
    pointerStartX.current = null;
    if (delta < -45 && !isLast) {
      goNext();
    } else if (delta > 45 && !isFirst) {
      goBack();
    }
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') {
      pointerStartX.current = e.clientX;
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (delta < -60 && !isLast) {
      goNext();
    } else if (delta > 60 && !isFirst) {
      goBack();
    }
  };

  return (
    <div className="min-h-[100dvh] w-full overflow-x-hidden bg-[#F6F7FB] text-[#253047] flex items-center justify-center sm:p-6">
      <main
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="w-full sm:max-w-[440px] h-[100dvh] max-h-[100dvh] sm:h-auto sm:min-h-[720px] sm:max-h-[820px] bg-white sm:rounded-[30px] sm:border sm:border-[#E9ECF2] sm:shadow-[0_20px_56px_rgba(23,35,56,0.08)] flex flex-col justify-between px-5 sm:px-6 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] overflow-hidden"
      >
        {/* Top bar */}
        <header className="shrink-0 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <MindShieldLogo size="sm" variant="light" />
            <span className="text-[15px] font-extrabold tracking-tight text-[#172338]">
              MindShield
            </span>
          </div>

          {!isLast ? (
            <button
              type="button"
              onClick={onFinish}
              className="min-h-[40px] px-3 rounded-[12px] text-sm font-semibold text-[#5E687B] hover:text-[#172338] hover:bg-[#F6F7FB] transition-colors"
            >
              Skip
            </button>
          ) : (
            <div className="h-[40px]" aria-hidden="true" />
          )}
        </header>

        {/* Slide Body: Illustration + Title + Description sized cleanly for mobile 100dvh */}
        <section
          key={slide.id}
          aria-live="polite"
          className="flex-1 min-h-0 flex flex-col items-center justify-center gap-4 sm:gap-5 py-2 sm:py-4 animate-screen-in"
        >
          <div
            className={`w-full rounded-[22px] ${slide.accentBg} px-3 py-3 sm:px-4 sm:py-5 flex items-center justify-center shrink min-h-0`}
          >
            <Illustration />
          </div>

          <div className="text-center px-1 space-y-2 shrink-0">
            <h1 className="text-[clamp(1.3rem,5.4vw,1.625rem)] font-extrabold tracking-tight text-[#172338] leading-snug">
              {slide.headline}
            </h1>
            <p className="text-[clamp(0.875rem,3.6vw,0.95rem)] text-[#5E687B] leading-relaxed max-w-[320px] mx-auto">
              {slide.description}
            </p>
          </div>
        </section>

        {/* Bottom-anchored Pagination & Primary CTA */}
        <footer className="shrink-0 pt-2 space-y-3 sm:space-y-4">
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Onboarding slides">
              {SLIDES.map((s, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Slide ${idx + 1} of ${SLIDES.length}: ${s.headline}`}
                    onClick={() => setCurrentIndex(idx)}
                    className="min-h-[32px] min-w-[26px] flex items-center justify-center"
                  >
                    <span
                      className={`h-2 rounded-full transition-all duration-200 ${
                        active ? 'w-7 bg-[#24324A]' : 'w-2 bg-[#D3DAE8] hover:bg-[#A9B4C9]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <p className="text-xs font-semibold text-[#5E687B] tabular-nums">
              {currentIndex + 1} of {SLIDES.length}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {!isFirst && (
              <button
                type="button"
                onClick={goBack}
                className="min-h-[48px] sm:min-h-[50px] px-4 rounded-[16px] bg-[#F6F7FB] hover:bg-[#E9ECF2] active:scale-[0.98] text-[#24324A] text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-all shrink-0"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back</span>
              </button>
            )}

            <button
              type="button"
              onClick={goNext}
              className="flex-1 min-h-[48px] sm:min-h-[50px] px-6 rounded-[16px] bg-[#24324A] hover:bg-[#172338] active:scale-[0.985] text-white text-[15px] font-bold inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(36,50,74,0.18)] transition-all"
            >
              <span>{isLast ? 'Get Started' : 'Continue'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
