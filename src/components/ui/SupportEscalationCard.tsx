import React from 'react';
import { HeartHandshake, ArrowRight } from 'lucide-react';

interface SupportEscalationCardProps {
  onOpenSupport: () => void;
  compact?: boolean;
}

export function SupportEscalationCard({
  onOpenSupport,
  compact = false,
}: SupportEscalationCardProps) {
  return (
    <section
      aria-label="Campus support options"
      className={`rounded-[22px] bg-[#FBF8F3] border border-[#EDE3D5] ${
        compact ? 'p-4' : 'p-5'
      }`}
    >
      <div className="flex items-start gap-3.5">
        <div className="w-10 h-10 rounded-2xl bg-[#F3E7D8] text-[#8F5B3C] flex items-center justify-center shrink-0 mt-0.5">
          <HeartHandshake className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-[16px] font-bold text-[#172338] leading-snug">
            Things have felt a little demanding lately.
          </h3>
          <p className="text-[14px] text-[#4A5568] mt-1 leading-relaxed">
            You don&apos;t have to manage everything alone. Talking to someone could help.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 mt-4">
            <button
              type="button"
              onClick={onOpenSupport}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#24324A] hover:bg-[#172338] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Campus support
            </button>
            <button
              type="button"
              onClick={onOpenSupport}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-[#F6F7FB] text-[#24324A] border border-[#DCE1EC] text-sm font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Explore support options</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
