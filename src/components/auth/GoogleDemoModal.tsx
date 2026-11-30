import React from 'react';
import { ChevronRight, ShieldCheck } from 'lucide-react';
import { UserAccount } from '../../types/mindshield';
import { ModalSheet } from '../ui/ModalSheet';

interface GoogleDemoModalProps {
  open: boolean;
  onClose: () => void;
  onSelectAccount: (user: UserAccount) => void;
}

const DEMO_GOOGLE_ACCOUNTS: UserAccount[] = [
  {
    name: 'Alex Morgan',
    firstName: 'Alex',
    initials: 'AM',
    email: 'alex.morgan@university.edu',
    semester: 'Semester 2 · Year 2',
    program: 'B.Sc. Computer Science',
    isDemo: false,
    provider: 'google',
  },
  {
    name: 'Maya Lin',
    firstName: 'Maya',
    initials: 'ML',
    email: 'maya.lin@university.edu',
    semester: 'Semester 2 · Year 3',
    program: 'B.A. Cognitive Science',
    isDemo: false,
    provider: 'google',
  },
];

export function GoogleMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M21.8 12.23c0-.68-.06-1.36-.18-2.02H12v3.83h5.5a4.7 4.7 0 0 1-2.04 3.09v2.56h3.3c1.93-1.78 3.04-4.4 3.04-7.46Z"
      />
      <path
        fill="#34A853"
        d="M12 22c2.76 0 5.08-.91 6.77-2.47l-3.3-2.56c-.92.62-2.09.98-3.47.98-2.67 0-4.93-1.8-5.74-4.22H2.85v2.64A10.22 10.22 0 0 0 12 22Z"
      />
      <path
        fill="#FBBC05"
        d="M6.26 13.73A6.13 6.13 0 0 1 5.94 12c0-.6.11-1.19.32-1.73V7.63H2.85A10.2 10.2 0 0 0 1.8 12c0 1.65.4 3.2 1.05 4.37l3.41-2.64Z"
      />
      <path
        fill="#EA4335"
        d="M12 6.05c1.5 0 2.85.52 3.91 1.53l2.93-2.93C17.07 3 14.76 2 12 2a10.22 10.22 0 0 0-9.15 5.63l3.41 2.64C7.07 7.85 9.33 6.05 12 6.05Z"
      />
    </svg>
  );
}

export function GoogleDemoModal({
  open,
  onClose,
  onSelectAccount,
}: GoogleDemoModalProps) {
  return (
    <ModalSheet
      open={open}
      onClose={onClose}
      title="Continue with Google"
      subtitle="Simulated campus Google sign-in for this alpha prototype."
      maxWidthClass="max-w-md"
    >
      <div className="space-y-4">
        <div className="rounded-[16px] bg-[#F6F7FB] border border-[#E9ECF2] p-3.5 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-[#4D9B79] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs text-[#5E687B] leading-relaxed">
            Prototype simulation only—no real Google account is accessed or connected. Choose a
            sample student profile below to continue locally.
          </p>
        </div>

        <div className="space-y-2">
          {DEMO_GOOGLE_ACCOUNTS.map((account) => (
            <button
              key={account.email}
              type="button"
              onClick={() => onSelectAccount(account)}
              className="w-full min-h-[60px] px-3.5 py-3 rounded-[16px] bg-white hover:bg-[#F6F7FB] active:scale-[0.99] border border-[#E9ECF2] flex items-center justify-between gap-3 text-left transition-all"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-full bg-[#E9E5FF] text-[#483BA8] text-xs font-extrabold flex items-center justify-center shrink-0">
                  {account.initials}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#172338] truncate">{account.name}</p>
                  <p className="text-xs text-[#5E687B] truncate">{account.email}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#7B8496] shrink-0" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </ModalSheet>
  );
}
