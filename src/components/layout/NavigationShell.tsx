import React from 'react';
import {
  BarChart3,
  CalendarDays,
  HeartHandshake,
  HelpCircle,
  Home,
  SmilePlus,
  User,
} from 'lucide-react';
import { TabId, UserAccount } from '../../types/mindshield';
import { STUDENT_PROFILE } from '../../data/seedData';
import { MindShieldLogo } from '../brand/MindShieldLogo';

interface NavigationShellProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  trackingPaused: boolean;
  user?: UserAccount;
  onOpenHelp: () => void;
  onOpenSupport: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: {
  id: TabId;
  label: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}[] = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'insights', label: 'Insights', Icon: BarChart3 },
  { id: 'planner', label: 'Planner', Icon: CalendarDays },
  { id: 'checkin', label: 'Check-in', Icon: SmilePlus },
  { id: 'profile', label: 'Profile', Icon: User },
];

export function NavigationShell({
  activeTab,
  onSelectTab,
  trackingPaused,
  user,
  onOpenHelp,
  onOpenSupport,
  children,
}: NavigationShellProps) {
  const displayName = user?.name ?? STUDENT_PROFILE.name;
  const displayInitials = user?.initials ?? STUDENT_PROFILE.initials;

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#253047] flex flex-col lg:flex-row">
      {/* Desktop Left Navigation Rail */}
      <aside
        aria-label="Main navigation"
        className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:fixed lg:inset-y-0 lg:left-0 bg-white border-r border-[#E9ECF2] px-4 py-6 z-30"
      >
        <div className="flex items-center gap-3 px-3 pb-6 border-b border-[#E9ECF2]">
          <MindShieldLogo size="md" variant="light" />
          <div className="min-w-0">
            <span className="block text-lg font-extrabold tracking-tight text-[#172338] leading-tight">
              MindShield
            </span>
            <span className="block text-xs text-[#5E687B] truncate">
              Student well-being companion
            </span>
          </div>
        </div>

        <nav className="mt-5 space-y-1.5 flex-1">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTab(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full min-h-[46px] px-3.5 py-2.5 rounded-[14px] flex items-center gap-3 text-[15px] font-semibold transition-all active:scale-[0.985] ${
                  isActive
                    ? 'bg-[#24324A] text-white shadow-[0_4px_12px_rgba(36,50,74,0.16)]'
                    : 'text-[#525D72] hover:bg-[#F6F7FB] hover:text-[#172338]'
                }`}
              >
                <Icon
                  className="w-5 h-5 shrink-0"
                  strokeWidth={isActive ? 2.2 : 1.85}
                  aria-hidden="true"
                />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-4 border-t border-[#E9ECF2] space-y-1.5">
          <button
            type="button"
            onClick={onOpenHelp}
            className="w-full min-h-[44px] px-3.5 py-2 rounded-[14px] text-sm font-medium text-[#525D72] hover:bg-[#F6F7FB] hover:text-[#172338] flex items-center gap-2.5 transition-colors"
          >
            <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>How MindShield works</span>
          </button>
          <button
            type="button"
            onClick={onOpenSupport}
            className="w-full min-h-[44px] px-3.5 py-2 rounded-[14px] text-sm font-medium text-[#525D72] hover:bg-[#FBF8F3] hover:text-[#172338] flex items-center gap-2.5 transition-colors"
          >
            <HeartHandshake className="w-4 h-4 shrink-0 text-[#4D9B79]" aria-hidden="true" />
            <span>Campus support</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            className="w-full mt-2 p-2.5 rounded-[16px] bg-[#F6F7FB] hover:bg-[#EEF1F7] flex items-center gap-3 text-left transition-colors"
          >
            <div className="w-9 h-9 rounded-full bg-[#E9E5FF] text-[#483BA8] font-bold text-xs flex items-center justify-center shrink-0">
              {displayInitials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#172338] truncate">{displayName}</p>
              <p className="text-xs text-[#5E687B] truncate">
                {trackingPaused
                  ? 'Tracking paused'
                  : user?.isDemo
                  ? 'Demo mode · SDG 3 & 4'
                  : 'SDG 3 & 4 Companion'}
              </p>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="flex-1 lg:pl-64 pb-24 lg:pb-12 w-full">
        <div className="w-full max-w-[1080px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7">
          {trackingPaused && (
            <div
              role="status"
              className="mb-4 rounded-[16px] bg-[#E9E5FF]/65 border border-[#D4CCFA] px-4 py-3 flex items-center justify-between gap-3"
            >
              <p className="text-xs sm:text-sm text-[#172338]">
                <strong className="font-bold">Habit tracking is paused.</strong> Your planner and
                voluntary check-ins still work normally.
              </p>
              <button
                type="button"
                onClick={() => onSelectTab('profile')}
                className="text-xs sm:text-sm font-bold text-[#483BA8] hover:underline whitespace-nowrap shrink-0 min-h-[36px] px-2"
              >
                Manage
              </button>
            </div>
          )}
          <div key={activeTab} className="animate-screen-in">
            {children}
          </div>
        </div>
      </main>

      {/* Mobile Fixed Bottom Navigation Bar (5 destinations, tactile active highlight) */}
      <nav
        aria-label="Bottom navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E9ECF2] shadow-[0_-6px_22px_rgba(23,35,56,0.05)] pb-safe"
      >
        <div className="grid grid-cols-5 max-w-lg mx-auto h-16 px-1">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectTab(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center min-h-[48px] transition-all active:scale-95 ${
                  isActive ? 'text-[#172338]' : 'text-[#5E687B] hover:text-[#253047]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 w-7 h-[3px] rounded-b-full bg-[#24324A]"
                  />
                )}
                <span
                  className={`w-11 h-7 rounded-[12px] flex items-center justify-center transition-colors ${
                    isActive ? 'bg-[#E9E5FF]/80 text-[#24324A]' : ''
                  }`}
                >
                  <Icon
                    className="w-[20px] h-[20px]"
                    strokeWidth={isActive ? 2.25 : 1.8}
                    aria-hidden="true"
                  />
                </span>
                <span
                  className={`text-[11px] mt-0.5 leading-none whitespace-nowrap ${
                    isActive ? 'font-bold text-[#172338]' : 'font-medium text-[#5E687B]'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
