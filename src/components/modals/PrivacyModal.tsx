import React from 'react';
import { Calendar, Download, Lock, Moon, PauseCircle, PlayCircle, Smartphone } from 'lucide-react';
import { TrackingPreferences } from '../../types/mindshield';
import { ModalSheet } from '../ui/ModalSheet';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
  tracking: TrackingPreferences;
  onTogglePause: () => void;
  onExportData: () => void;
}

const DATA_CATEGORIES = [
  {
    icon: Moon,
    title: 'Sleep duration & timing',
    why: 'Helps notice irregular rest patterns before they build up across a busy week.',
    statusKey: 'sleepTracking' as const,
  },
  {
    icon: Smartphone,
    title: 'Screen time & late-night usage',
    why: 'Distinguishes study sessions from evening wind-down time so nudges stay relevant.',
    statusKey: 'screenTimeMonitoring' as const,
  },
  {
    icon: Calendar,
    title: 'Assignment deadlines & workload',
    why: 'Detects days where two or more deadlines cluster tightly so you can pace ahead.',
    statusKey: 'deadlineAnalysis' as const,
  },
];

export function PrivacyModal({
  open,
  onClose,
  tracking,
  onTogglePause,
  onExportData,
}: PrivacyModalProps) {
  return (
    <ModalSheet
      open={open}
      onClose={onClose}
      title="Your data belongs to you."
      subtitle="Opt-in tracking you can adjust, pause, export, or erase anytime."
      maxWidthClass="max-w-xl"
      footer={
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onExportData}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCE1EC] bg-white hover:bg-[#F6F7FB] text-[#24324A] text-sm font-semibold transition-colors inline-flex items-center gap-2"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#24324A] hover:bg-[#172338] text-white text-sm font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="rounded-2xl bg-[#DDF5E9]/60 border border-[#C6EBD8] p-4 flex items-start gap-3">
          <Lock className="w-5 h-5 text-[#2D6E52] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm text-[#172338] leading-relaxed">
            <strong className="font-bold">Private by design.</strong> MindShield never shares
            individual check-ins, habits, or risk signals with professors, advisors, or external
            services. In this alpha prototype, all data stays in your browser&apos;s local storage.
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-bold text-[#172338]">What MindShield uses & why</h3>
          {DATA_CATEGORIES.map((item) => {
            const Icon = item.icon;
            const enabled = !tracking.trackingPaused && tracking[item.statusKey];
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E9ECF2] p-4 bg-white flex items-start gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-[#F6F7FB] text-[#24324A] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#253047]">{item.title}</h4>
                    <span
                      className={`text-xs font-semibold ${
                        enabled ? 'text-[#4D9B79]' : 'text-[#7B8496]'
                      }`}
                    >
                      {enabled ? 'Active' : 'Paused'}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#7B8496] mt-1 leading-relaxed">{item.why}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-[#F6F7FB] border border-[#E9ECF2] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-[#172338]">
              {tracking.trackingPaused ? 'Habit tracking is currently paused' : 'Need a break from tracking?'}
            </p>
            <p className="text-xs text-[#7B8496] mt-0.5">
              {tracking.trackingPaused
                ? 'Resume anytime to include sleep, screen, and deadline patterns again.'
                : 'Pausing stops habit signals immediately while keeping your planner usable.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onTogglePause}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#DCE1EC] hover:bg-[#EFF2F7] text-[#24324A] text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
          >
            {tracking.trackingPaused ? (
              <>
                <PlayCircle className="w-4 h-4 text-[#4D9B79]" aria-hidden="true" />
                <span>Resume tracking</span>
              </>
            ) : (
              <>
                <PauseCircle className="w-4 h-4 text-[#7B8496]" aria-hidden="true" />
                <span>Pause tracking</span>
              </>
            )}
          </button>
        </div>
      </div>
    </ModalSheet>
  );
}
