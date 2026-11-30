import React, { useState } from 'react';
import {
  Building2,
  Check,
  HeartHandshake,
  Info,
  MessageCircleHeart,
  Phone,
  Users,
} from 'lucide-react';
import { ModalSheet } from '../ui/ModalSheet';

interface SupportResourcesModalProps {
  open: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
}

const SUPPORT_CHANNELS = [
  {
    id: 'counselling',
    title: 'Campus Counselling Service',
    subtitle: 'Free, confidential 1-on-1 sessions for enrolled students',
    hours: 'Mon–Fri · 9:00 AM – 5:00 PM · Student Hub Level 2',
    actionLabel: 'Request callback (demo)',
    Icon: HeartHandshake,
    tint: 'bg-[#DDF5E9] text-[#2D6E52]',
  },
  {
    id: 'wellbeing',
    title: 'Student Well-being Office',
    subtitle: 'Academic adjustments, extension guidance, and study balance workshops',
    hours: 'Mon–Fri · 8:30 AM – 4:30 PM · wellbeing@campus.edu (placeholder)',
    actionLabel: 'View office hours',
    Icon: Building2,
    tint: 'bg-[#E3F0FC] text-[#356396]',
  },
  {
    id: 'peer',
    title: 'Peer Support Network',
    subtitle: 'Drop-in conversations with trained senior student mentors',
    hours: 'Tue & Thu · 2:00 PM – 6:00 PM · Library Commons',
    actionLabel: 'Save drop-in reminder',
    Icon: Users,
    tint: 'bg-[#E9E5FF] text-[#5547B8]',
  },
  {
    id: 'trusted',
    title: 'Reach out to a trusted person',
    subtitle: 'Sometimes a short message to a friend, tutor, or family member eases the week.',
    hours: 'Prompt: "Hey, this week has been a bit full—free for coffee or a quick chat?"',
    actionLabel: 'Copy gentle check-in message',
    Icon: MessageCircleHeart,
    tint: 'bg-[#FBF8F3] text-[#8F5B3C]',
  },
  {
    id: 'professional',
    title: '24/7 Student Support & Professional Care',
    subtitle: 'After-hours listening line and regional healthcare directory',
    hours: 'Placeholder helpline: 1-800-555-0199 (demo contact)',
    actionLabel: 'Copy demo number',
    Icon: Phone,
    tint: 'bg-[#F1F3F9] text-[#24324A]',
  },
];

export function SupportResourcesModal({
  open,
  onClose,
  onNotify,
}: SupportResourcesModalProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleAction = (channel: (typeof SUPPORT_CHANNELS)[number]) => {
    setSelectedId(channel.id);
    if (channel.id === 'trusted') {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText("Hey, this week has been a bit full—free for coffee or a quick chat?")
          .catch(() => {});
      }
      onNotify('Copied a gentle message starter you can send anytime.');
    } else if (channel.id === 'counselling') {
      onNotify('Demo callback request noted. In deployment, this links to university booking.');
    } else if (channel.id === 'peer') {
      onNotify('Saved Peer Support drop-in reminder (Tue & Thu, 2–6 PM).');
    } else if (channel.id === 'professional') {
      onNotify('Copied placeholder helpline number (demo resource).');
    } else {
      onNotify('Student Well-being Office hours noted (Mon–Fri, 8:30 AM – 4:30 PM).');
    }
  };

  return (
    <ModalSheet
      open={open}
      onClose={onClose}
      title="Support options"
      subtitle="You don't have to carry a busy week alone."
      maxWidthClass="max-w-xl"
      footer={
        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#24324A] hover:bg-[#172338] text-white text-sm font-semibold transition-colors"
          >
            Done
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="rounded-2xl bg-[#E3F0FC]/60 border border-[#CFE3F8] p-3.5 flex items-start gap-3">
          <Info className="w-4 h-4 text-[#356396] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-[13px] text-[#253047] leading-relaxed">
            <strong className="font-semibold">Prototype placeholder content:</strong> These campus
            contacts are realistic examples that can be replaced with your university&apos;s actual
            support directory. MindShield is a wellness companion and does not diagnose health
            conditions.
          </p>
        </div>

        <div className="space-y-3">
          {SUPPORT_CHANNELS.map((channel) => {
            const Icon = channel.Icon;
            const isSelected = selectedId === channel.id;
            return (
              <div
                key={channel.id}
                className="rounded-2xl border border-[#E9ECF2] bg-white p-4 flex items-start gap-3.5"
              >
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${channel.tint}`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[15px] font-bold text-[#172338]">{channel.title}</h3>
                  <p className="text-[13px] text-[#4A5568] mt-0.5 leading-relaxed">
                    {channel.subtitle}
                  </p>
                  <p className="text-xs text-[#7B8496] mt-1.5">{channel.hours}</p>
                  <button
                    type="button"
                    onClick={() => handleAction(channel)}
                    className="mt-3 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#F6F7FB] hover:bg-[#E9ECF2] text-[#24324A] text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#4D9B79]" />}
                    <span>{channel.actionLabel}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ModalSheet>
  );
}
