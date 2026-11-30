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
    <div className="min-h-screen bg-[#F6F7FB] text-[#253047] flex items-center justify-center sm:p-6">
      <main
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="w-full sm:max-w-[440px] min-h-screen sm:min-h-[780px] bg-white sm:rounded-[30px] sm:border sm:border-[#E9ECF2] sm:shadow-[0_20px_56px_rgba(23,35,56,0.08)] flex flex-col justify-between px-6 pt-6 pb-8 pb-safe"
      >
        {/* Top bar */}
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MindShieldLogo size="sm" variant="light" />
            <span className="text-[15px] font-extrabold tracking-tight text-[#172338]">
              MindShield
            </span>
          </div>

          {!isLast ? (
            <button
              type="button"
              onClick={onFinish}
              className="min-h-[44px] px-3 rounded-[12px] text-sm font-semibold text-[#5E687B] hover:text-[#172338] hover:bg-[#F6F7FB] transition-colors"
            >
              Skip
            </button>
          ) : (
            <div className="h-[44px]" aria-hidden="true" />
          )}
        </header>

        {/* Slide Body */}
        <section
          key={slide.id}
          aria-live="polite"
          className="flex-1 flex flex-col justify-center py-6 animate-screen-in"
        >
          <div
            className={`rounded-[26px] ${slide.accentBg} px-4 py-6 flex items-center justify-center min-h-[268px]`}
          >
            <Illustration />
          </div>

          <div className="mt-7 text-center px-1 space-y-3">
            <h1 className="text-[26px] font-extrabold tracking-tight text-[#172338] leading-snug">
              {slide.headline}
            </h1>
            <p className="text-[15px] text-[#5E687B] leading-relaxed max-w-[330px] mx-auto">
              {slide.description}
            </p>
          </div>
        </section>

        {/* Footer Pagination & Navigation */}
        <footer className="space-y-6">
          {/* Pagination Dots + accessible step counter */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2" role="tablist" aria-label="Onboarding slides">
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
                    className="min-h-[36px] min-w-[28px] flex items-center justify-center"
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

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {!isFirst && (
              <button
                type="button"
                onClick={goBack}
                className="min-h-[50px] px-4 rounded-[16px] bg-[#F6F7FB] hover:bg-[#E9ECF2] active:scale-[0.98] text-[#24324A] text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-all shrink-0"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back</span>
              </button>
            )}

            <button
              type="button"
              onClick={goNext}
              className="flex-1 min-h-[50px] px-6 rounded-[16px] bg-[#24324A] hover:bg-[#172338] active:scale-[0.985] text-white text-[15px] font-bold inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(36,50,74,0.18)] transition-all"
            >
              <span>{isLast ? 'Get Started' : 'Next'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
