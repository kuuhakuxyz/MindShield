import React from 'react';
import { ArrowRight, Lock, RotateCcw } from 'lucide-react';
import { MindShieldLogo } from '../brand/MindShieldLogo';
import { WelcomeBalanceIllustration } from '../onboarding/OnboardingIllustrations';

interface WelcomeScreenProps {
  onCreateAccount: () => void;
  onLogin: () => void;
  onReplayOnboarding: () => void;
}

export function WelcomeScreen({
  onCreateAccount,
  onLogin,
  onReplayOnboarding,
}: WelcomeScreenProps) {
  return (
    <div className="min-h-[100dvh] w-full overflow-x-hidden bg-[#FBF8F3] text-[#253047] flex items-center justify-center sm:p-6">
      <main className="w-full sm:max-w-[440px] h-[100dvh] max-h-[100dvh] sm:h-auto sm:min-h-[720px] sm:max-h-[820px] bg-[#FBF8F3] sm:bg-white sm:rounded-[30px] sm:border sm:border-[#EDE5D9] sm:shadow-[0_20px_56px_rgba(23,35,56,0.08)] flex flex-col justify-between px-5 sm:px-6 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] overflow-hidden animate-screen-in">
        {/* Top brand header */}
        <header className="shrink-0 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <MindShieldLogo size="sm" variant="light" />
            <span className="text-[16px] font-extrabold tracking-tight text-[#172338]">
              MindShield
            </span>
          </div>

          <button
            type="button"
            onClick={onReplayOnboarding}
            className="min-h-[40px] px-2.5 rounded-[12px] text-xs font-semibold text-[#5E687B] hover:text-[#172338] hover:bg-[#EFEAE0]/60 inline-flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Intro</span>
          </button>
        </header>

        {/* Center editorial illustration + messaging */}
        <section className="flex-1 min-h-0 flex flex-col items-center justify-center gap-4 sm:gap-5 py-2 text-center">
          <div className="w-full rounded-[22px] bg-[#FBF8F3] sm:bg-[#FBF8F3]/90 border border-[#EFE7DB]/80 px-3 py-3 sm:px-4 sm:py-4 flex items-center justify-center shrink min-h-0">
            <WelcomeBalanceIllustration />
          </div>

          <div className="space-y-2 px-1 shrink-0">
            <h1 className="text-[clamp(1.3rem,5.4vw,1.625rem)] font-extrabold tracking-tight text-[#172338] leading-snug">
              Take care of you, while you take care of your studies.
            </h1>
            <p className="text-[clamp(0.875rem,3.6vw,0.95rem)] text-[#5E687B] leading-relaxed max-w-[320px] mx-auto">
              Understand your habits, manage your workload, and find a little more balance along
              the way.
            </p>
          </div>
        </section>

        {/* Authentication actions + calm privacy reassurance */}
        <footer className="shrink-0 pt-2 space-y-4">
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={onCreateAccount}
              className="w-full min-h-[48px] sm:min-h-[50px] px-6 rounded-[16px] bg-[#24324A] hover:bg-[#172338] active:scale-[0.985] text-white text-[15px] font-bold inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(36,50,74,0.18)] transition-all"
            >
              <span>Create Account</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onLogin}
              className="w-full min-h-[48px] sm:min-h-[50px] px-6 rounded-[16px] bg-white hover:bg-[#F6F7FB] active:scale-[0.985] text-[#172338] border border-[#DCE1EC] text-[15px] font-bold transition-all"
            >
              Already have an account? Log In
            </button>
          </div>

          <div className="pt-3 border-t border-[#EAE2D6] text-center space-y-1">
            <p className="text-xs font-bold text-[#172338]">Your well-being comes first.</p>
            <p className="text-xs text-[#5E687B] inline-flex items-center justify-center gap-1.5">
              <Lock className="w-3 h-3 text-[#4D9B79]" aria-hidden="true" />
              <span>Your data. Your choices. Your control.</span>
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}
