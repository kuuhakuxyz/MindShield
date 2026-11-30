import React, { useMemo, useState } from 'react';
import {
  Activity,
  BookOpen,
  Info,
  Lock,
  Search,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { WellnessSignalResult } from '../../types/mindshield';
import { ModalSheet } from '../ui/ModalSheet';

interface HowItWorksModalProps {
  open: boolean;
  initialSection?: 'calculation' | 'guide';
  onClose: () => void;
  signal: WellnessSignalResult;
  onOpenSupport: () => void;
}

const HELP_ARTICLES = [
  {
    id: 'how-it-works',
    title: 'How MindShield works',
    summary:
      'MindShield brings together gentle signals from your sleep rhythm, evening screen habits, upcoming assignments, and quick daily check-ins to spot heavier weeks early.',
    detail:
      'Rather than waiting until deadlines pile up, MindShield nudges small adjustments—like moving one study block earlier or taking a short screen-free wind-down before bed.',
  },
  {
    id: 'why-track',
    title: 'Why we track these habits',
    summary:
      'Short sleep, late-night screen scrolling, and clustered due dates often appear days before students notice exhaustion.',
    detail:
      'Every signal is optional. You can turn individual categories off or pause tracking altogether inside Profile > Tracking preferences.',
  },
  {
    id: 'not-medical',
    title: 'Wellness indicator vs. medical advice',
    summary:
      'Your 0–100 score is a prototype wellness indicator designed for self-reflection—not a clinical or medical diagnosis.',
    detail:
      'MindShield never diagnoses burnout, depression, or anxiety. If weeks feel consistently heavy, campus counselling and student support services are always available.',
  },
  {
    id: 'privacy-data',
    title: 'Privacy and your data',
    summary:
      'All habits, deadlines, and check-ins in this alpha prototype stay locally on your device.',
    detail:
      'Nothing is shared with lecturers, faculty, or third parties. You can export a copy of your data or delete it anytime from the Privacy Center.',
  },
  {
    id: 'sdg-alignment',
    title: 'Supporting healthy learning (SDG 3 & SDG 4)',
    summary:
      'MindShield aligns with UN Sustainable Development Goal 3 (Good Health and Well-being) and Goal 4 (Quality Education).',
    detail:
      'Sustainable study habits protect your rest while helping you stay engaged and confident throughout the semester.',
  },
];

export function HowItWorksModal({
  open,
  initialSection = 'calculation',
  onClose,
  signal,
  onOpenSupport,
}: HowItWorksModalProps) {
  const [section, setSection] = useState<'calculation' | 'guide'>(initialSection);
  const [query, setQuery] = useState('');

  React.useEffect(() => {
    if (open) {
      setSection(initialSection);
      setQuery('');
    }
  }, [open, initialSection]);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HELP_ARTICLES;
    return HELP_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.detail.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <ModalSheet
      open={open}
      onClose={onClose}
      title={section === 'calculation' ? 'How your wellness signal works' : 'Help & MindShield guide'}
      subtitle="Transparent prototype logic · Never a medical diagnosis"
      maxWidthClass="max-w-xl"
      footer={
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSupport();
            }}
            className="min-h-[44px] px-3 py-2 text-sm font-semibold text-[#24324A] hover:text-[#172338] transition-colors"
          >
            View support resources
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#24324A] hover:bg-[#172338] text-white text-sm font-semibold transition-colors"
          >
            Got it
          </button>
        </div>
      }
    >
      {/* Segmented switcher */}
      <div
        className="grid grid-cols-2 gap-1 p-1 bg-[#F1F3F9] rounded-2xl mb-5"
        role="tablist"
        aria-label="Help sections"
      >
        <button
          type="button"
          role="tab"
          aria-selected={section === 'calculation'}
          onClick={() => setSection('calculation')}
          className={`min-h-[40px] rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${
            section === 'calculation'
              ? 'bg-white text-[#172338] shadow-xs'
              : 'text-[#7B8496] hover:text-[#253047]'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
          <span>Signal breakdown</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={section === 'guide'}
          onClick={() => setSection('guide')}
          className={`min-h-[40px] rounded-xl text-sm font-semibold transition-colors flex items-center justify-center gap-2 ${
            section === 'guide'
              ? 'bg-white text-[#172338] shadow-xs'
              : 'text-[#7B8496] hover:text-[#253047]'
          }`}
        >
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <span>Guide & FAQs</span>
        </button>
      </div>

      {section === 'calculation' ? (
        <div className="space-y-5">
          <div className="rounded-2xl bg-[#F6F7FB] border border-[#E9ECF2] p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#6B9DD4] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm text-[#253047] leading-relaxed">
              Your current wellness signal is{' '}
              <strong className="font-bold tabular-nums">{signal.score} / 100</strong> (
              {signal.statusLabel}). Lower scores reflect steadier rest and manageable workload;
              higher scores highlight habits worth noticing.
            </div>
          </div>

          <div className="space-y-3.5">
            <h3 className="text-sm font-bold text-[#172338]">Contributing signals right now</h3>
            {signal.factors.map((factor) => (
              <div
                key={factor.id}
                className="rounded-2xl border border-[#E9ECF2] p-4 bg-white"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#253047]">{factor.label}</span>
                  <span className="text-xs font-semibold text-[#7B8496] tabular-nums">
                    {factor.enabled ? `${factor.weightPercent}% weight` : 'Paused'}
                  </span>
                </div>
                <p className="text-[13px] text-[#7B8496] mt-1">{factor.summary}</p>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex-1 h-2 rounded-full bg-[#EFF2F7] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        !factor.enabled
                          ? 'bg-[#CBD3E1]'
                          : factor.factorScore <= 34
                          ? 'bg-[#4D9B79]'
                          : factor.factorScore <= 64
                          ? 'bg-[#8578E8]'
                          : 'bg-[#C97B5A]'
                      }`}
                      style={{ width: `${factor.enabled ? Math.max(8, factor.factorScore) : 0}%` }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-[#253047] tabular-nums w-12 text-right">
                    {factor.enabled ? `${factor.factorScore}/100` : 'Off'}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-[#FBF8F3] border border-[#EDE3D5] p-4 space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-[#172338]">
              <ShieldCheck className="w-4 h-4 text-[#4D9B79]" aria-hidden="true" />
              <span>Important note on accuracy</span>
            </div>
            <p className="text-[13px] text-[#4A5568] leading-relaxed">
              This calculation is a transparent demonstration model for the MindShield alpha
              prototype. It is an approximate wellness indicator—not a medical assessment or
              clinical diagnosis.
            </p>
            <div className="pt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#7B8496] tabular-nums">
              <span>0–34 · Low risk</span>
              <span>35–64 · Moderate signal</span>
              <span>65–100 · Elevated signal</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#7B8496] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <label htmlFor="help-search-input" className="sr-only">
              Search help topics
            </label>
            <input
              id="help-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics (sleep, privacy, score...)"
              className="w-full min-h-[44px] pl-10 pr-4 rounded-xl border border-[#DCE1EC] bg-[#FAFBFD] text-sm text-[#253047] placeholder:text-[#7B8496]"
            />
          </div>

          {filteredArticles.length === 0 ? (
            <div className="py-8 text-center text-sm text-[#7B8496]">
              No guide topics matched &ldquo;{query}&rdquo;. Try searching for sleep, privacy, or
              score.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="rounded-2xl border border-[#E9ECF2] bg-white p-4 space-y-1.5"
                >
                  <h3 className="text-[15px] font-bold text-[#172338] flex items-center gap-2">
                    {article.id === 'privacy-data' ? (
                      <Lock className="w-4 h-4 text-[#8578E8] shrink-0" aria-hidden="true" />
                    ) : (
                      <Activity className="w-4 h-4 text-[#4D9B79] shrink-0" aria-hidden="true" />
                    )}
                    <span>{article.title}</span>
                  </h3>
                  <p className="text-sm text-[#253047] leading-relaxed">{article.summary}</p>
                  <p className="text-[13px] text-[#7B8496] leading-relaxed">{article.detail}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </ModalSheet>
  );
}
