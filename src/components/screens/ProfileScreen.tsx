import React, { useState } from 'react';
import {
  AlertCircle,
  Bell,
  ChevronRight,
  Download,
  HeartHandshake,
  HelpCircle,
  Lock,
  LogOut,
  Mail,
  PauseCircle,
  PlayCircle,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  NotificationPreferences,
  TrackingPreferences,
  UserAccount,
} from '../../types/mindshield';
import { STUDENT_PROFILE } from '../../data/seedData';
import { ToggleSwitch } from '../ui/ToggleSwitch';
import { ModalSheet } from '../ui/ModalSheet';

interface ProfileScreenProps {
  user?: UserAccount;
  tracking: TrackingPreferences;
  notifications: NotificationPreferences;
  onUpdateTracking: (patch: Partial<TrackingPreferences>) => void;
  onUpdateNotifications: (patch: Partial<NotificationPreferences>) => void;
  onOpenPrivacy: () => void;
  onOpenSupport: () => void;
  onOpenHelpGuide: () => void;
  onExportData: () => void;
  onDeletePersonalData: () => void;
  onResetDemoData: () => void;
  onReplayOnboarding: () => void;
  onSignOut: () => void;
  onNotify: (message: string) => void;
}

export function ProfileScreen({
  user,
  tracking,
  notifications,
  onUpdateTracking,
  onUpdateNotifications,
  onOpenPrivacy,
  onOpenSupport,
  onOpenHelpGuide,
  onExportData,
  onDeletePersonalData,
  onResetDemoData,
  onReplayOnboarding,
  onSignOut,
  onNotify,
}: ProfileScreenProps) {
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTopic, setContactTopic] = useState('Feedback on prototype');
  const [contactNote, setContactNote] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);

  const enabledSignalsCount = [
    tracking.screenTimeMonitoring,
    tracking.sleepTracking,
    tracking.deadlineAnalysis,
    tracking.personalizedNudges,
  ].filter(Boolean).length;

  const handleSendContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactNote.trim()) {
      setContactError('Add a short message so we know how to help.');
      return;
    }
    setContactError(null);
    setContactOpen(false);
    setContactNote('');
    onNotify('Support message noted (prototype demo). Thank you for sharing.');
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <header>
        <h1 className="text-[26px] sm:text-[28px] font-extrabold tracking-tight text-[#172338]">
          Profile &amp; settings
        </h1>
        <p className="text-[15px] text-[#7B8496] mt-0.5">
          Control what MindShield notices and how it supports you.
        </p>
      </header>

      {/* Student Profile Card */}
      <section
        aria-label="Student profile"
        className="rounded-[24px] bg-white border border-[#E9ECF2] p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4"
      >
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-16 h-16 rounded-2xl bg-[#24324A] text-white text-xl font-extrabold flex items-center justify-center shrink-0">
            {user?.initials ?? STUDENT_PROFILE.initials}
          </div>
          <div className="min-w-0">
            <h2 className="text-xl font-extrabold text-[#172338] truncate">
              {user?.name ?? STUDENT_PROFILE.name}
            </h2>
            <p className="text-sm text-[#5A657A] truncate">
              {user?.email ?? STUDENT_PROFILE.email}
            </p>
            <p className="text-xs text-[#5E687B] mt-1">
              {user?.semester ?? STUDENT_PROFILE.semester} ·{' '}
              {user?.program ?? STUDENT_PROFILE.program}
              {user?.isDemo ? ' · Demo access' : ''}
            </p>
          </div>
        </div>

        <div className="text-left sm:text-right">
          <p className="text-xs font-semibold text-[#7B8496]">Tracking status</p>
          <p
            className={`text-sm font-bold mt-0.5 ${
              tracking.trackingPaused ? 'text-[#8F4A2F]' : 'text-[#2D6E52]'
            }`}
          >
            {tracking.trackingPaused
              ? 'Paused by you'
              : `Active · ${enabledSignalsCount} of 4 signals on`}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Tracking & Notifications */}
        <div className="lg:col-span-7 space-y-5">
          {/* Tracking Preferences */}
          <section
            aria-labelledby="tracking-pref-heading"
            className="rounded-[24px] bg-white border border-[#E9ECF2] p-5 sm:p-6"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#EFF2F7]">
              <div className="w-9 h-9 rounded-2xl bg-[#E9E5FF] text-[#5547B8] flex items-center justify-center shrink-0">
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h2 id="tracking-pref-heading" className="text-[17px] font-bold text-[#172338]">
                  Tracking preferences
                </h2>
                <p className="text-xs text-[#7B8496]">
                  All habit signals are opt-in and adjustable anytime
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#EFF2F7] mt-1">
              <ToggleSwitch
                id="toggle-screen-time"
                label="Screen time monitoring"
                description="Notice study vs. late-night screen patterns."
                checked={tracking.screenTimeMonitoring}
                disabled={tracking.trackingPaused}
                onChange={(val) => onUpdateTracking({ screenTimeMonitoring: val })}
              />
              <ToggleSwitch
                id="toggle-sleep"
                label="Sleep tracking"
                description="Compare weekly sleep consistency against your routine."
                checked={tracking.sleepTracking}
                disabled={tracking.trackingPaused}
                onChange={(val) => onUpdateTracking({ sleepTracking: val })}
              />
              <ToggleSwitch
                id="toggle-deadlines"
                label="Deadline analysis"
                description="Spot clustered assignments before busy days arrive."
                checked={tracking.deadlineAnalysis}
                disabled={tracking.trackingPaused}
                onChange={(val) => onUpdateTracking({ deadlineAnalysis: val })}
              />
              <ToggleSwitch
                id="toggle-nudges"
                label="Personalized nudges"
                description="Show gentle suggestions like evening wind-down breaks."
                checked={tracking.personalizedNudges}
                disabled={tracking.trackingPaused}
                onChange={(val) => onUpdateTracking({ personalizedNudges: val })}
              />
            </div>
          </section>

          {/* Notifications */}
          <section
            aria-labelledby="notifications-heading"
            className="rounded-[24px] bg-white border border-[#E9ECF2] p-5 sm:p-6"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-[#EFF2F7]">
              <div className="w-9 h-9 rounded-2xl bg-[#E3F0FC] text-[#356396] flex items-center justify-center shrink-0">
                <Bell className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h2 id="notifications-heading" className="text-[17px] font-bold text-[#172338]">
                  Notifications
                </h2>
                <p className="text-xs text-[#7B8496]">
                  Choose calm reminders that fit your study day
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#EFF2F7] mt-1">
              <ToggleSwitch
                id="notif-checkin"
                label="Daily check-in reminders"
                description="A quiet evening nudge to log a 10-second reflection."
                checked={notifications.dailyCheckInReminders}
                onChange={(val) => onUpdateNotifications({ dailyCheckInReminders: val })}
              />
              <ToggleSwitch
                id="notif-winddown"
                label="Wind-down reminders"
                description="Gentle prompt 20 minutes before your target bedtime."
                checked={notifications.windDownReminders}
                onChange={(val) => onUpdateNotifications({ windDownReminders: val })}
              />
              <ToggleSwitch
                id="notif-deadlines"
                label="Deadline reminders"
                description="Heads-up when two or more tasks sit close together."
                checked={notifications.deadlineReminders}
                onChange={(val) => onUpdateNotifications({ deadlineReminders: val })}
              />
              <ToggleSwitch
                id="notif-nudges"
                label="Wellness nudges"
                description="Occasional study pacing and break ideas."
                checked={notifications.wellnessNudges}
                onChange={(val) => onUpdateNotifications({ wellnessNudges: val })}
              />
            </div>
          </section>
        </div>

        {/* Right Column: Privacy Center, Support, Prototype Controls */}
        <div className="lg:col-span-5 space-y-5">
          {/* Privacy Center */}
          <section
            aria-labelledby="privacy-center-heading"
            className="rounded-[24px] bg-white border border-[#E9ECF2] p-5 sm:p-6 space-y-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#DDF5E9] text-[#2D6E52] flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 id="privacy-center-heading" className="text-[17px] font-bold text-[#172338]">
                  Your data belongs to you.
                </h2>
                <p className="text-[13px] text-[#5A657A] mt-1 leading-relaxed">
                  MindShield tracks sleep consistency, screen routines, and assignment dates only
                  with your permission so you can spot heavy weeks early. Nothing is shared with
                  lecturers or external parties.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#24324A] hover:bg-[#172338] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>View data permissions</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onUpdateTracking({ trackingPaused: !tracking.trackingPaused })
                }
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F6F7FB] hover:bg-[#E9ECF2] text-[#24324A] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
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

              <button
                type="button"
                onClick={onExportData}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#DCE1EC] bg-white hover:bg-[#F6F7FB] text-[#253047] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download className="w-4 h-4 text-[#5A657A]" aria-hidden="true" />
                <span>Export my data</span>
              </button>

              <button
                type="button"
                onClick={() => setConfirmDeleteOpen(true)}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#ECD6CC] bg-[#FBF8F3] hover:bg-[#F6E6DF] text-[#8F4A2F] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>Delete my data</span>
              </button>
            </div>
          </section>

          {/* Support & Documentation */}
          <section
            aria-labelledby="support-links-heading"
            className="rounded-[24px] bg-white border border-[#E9ECF2] p-5 space-y-2"
          >
            <h2 id="support-links-heading" className="text-[17px] font-bold text-[#172338] px-1 pb-1">
              Support &amp; help
            </h2>

            <div className="divide-y divide-[#EFF2F7]">
              <button
                type="button"
                onClick={onOpenSupport}
                className="w-full min-h-[52px] px-2 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#F6F7FB] rounded-xl transition-colors"
              >
                <span className="flex items-center gap-3">
                  <HeartHandshake className="w-4 h-4 text-[#4D9B79] shrink-0" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold text-[#172338]">
                      Campus counselling
                    </span>
                    <span className="block text-xs text-[#7B8496]">
                      Confidential student sessions &amp; drop-in hours
                    </span>
                  </span>
                </span>
                <ChevronRight className="w-4 h-4 text-[#9AA2B1] shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenSupport}
                className="w-full min-h-[52px] px-2 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#F6F7FB] rounded-xl transition-colors"
              >
                <span className="flex items-center gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#6B9DD4] shrink-0" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold text-[#172338]">
                      Student support services
                    </span>
                    <span className="block text-xs text-[#7B8496]">
                      Well-being office, peer mentors &amp; resources
                    </span>
                  </span>
                </span>
                <ChevronRight className="w-4 h-4 text-[#9AA2B1] shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenHelpGuide}
                className="w-full min-h-[52px] px-2 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#F6F7FB] rounded-xl transition-colors"
              >
                <span className="flex items-center gap-3">
                  <HelpCircle className="w-4 h-4 text-[#8578E8] shrink-0" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold text-[#172338]">
                      FAQs &amp; how MindShield works
                    </span>
                    <span className="block text-xs text-[#7B8496]">
                      Signal calculation, privacy &amp; study tips
                    </span>
                  </span>
                </span>
                <ChevronRight className="w-4 h-4 text-[#9AA2B1] shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setContactOpen(true)}
                className="w-full min-h-[52px] px-2 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#F6F7FB] rounded-xl transition-colors"
              >
                <span className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#5A657A] shrink-0" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold text-[#172338]">
                      Contact support
                    </span>
                    <span className="block text-xs text-[#7B8496]">
                      Send prototype feedback or report an issue
                    </span>
                  </span>
                </span>
                <ChevronRight className="w-4 h-4 text-[#9AA2B1] shrink-0" aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* Prototype & Session Controls */}
          <section className="rounded-[22px] bg-[#FAFBFD] border border-[#E9ECF2] p-4 space-y-3">
            <div>
              <h2 className="text-sm font-bold text-[#172338]">Account &amp; prototype controls</h2>
              <p className="text-xs text-[#5E687B] mt-0.5">
                Switch accounts, replay the welcome tour, or restore sample data.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onReplayOnboarding}
                className="min-h-[44px] px-3.5 py-2 rounded-[14px] bg-white border border-[#DCE1EC] hover:bg-[#EFF2F7] text-xs font-semibold text-[#24324A] inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#8578E8]" aria-hidden="true" />
                <span>Replay intro</span>
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetOpen(true)}
                className="min-h-[44px] px-3.5 py-2 rounded-[14px] bg-white border border-[#DCE1EC] hover:bg-[#EFF2F7] text-xs font-semibold text-[#24324A] inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset demo data</span>
              </button>
            </div>
            <button
              type="button"
              onClick={onSignOut}
              className="w-full min-h-[46px] px-4 py-2 rounded-[14px] bg-white border border-[#DCE1EC] hover:bg-[#FBF8F3] hover:border-[#E5CBB9] text-xs font-bold text-[#172338] inline-flex items-center justify-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4 text-[#5E687B]" aria-hidden="true" />
              <span>{user?.isDemo ? 'Exit demo to welcome' : 'Sign out'}</span>
            </button>
          </section>
        </div>
      </div>

      {/* Delete Data Confirmation Modal */}
      <ModalSheet
        open={confirmDeleteOpen}
        onClose={() => setConfirmDeleteOpen(false)}
        title="Delete your saved data?"
        subtitle="You're always in control of what stays on this device."
        maxWidthClass="max-w-md"
        footer={
          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setConfirmDeleteOpen(false)}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCE1EC] bg-white hover:bg-[#F6F7FB] text-sm font-semibold text-[#253047]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onDeletePersonalData();
                setConfirmDeleteOpen(false);
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#9C5237] hover:bg-[#824129] text-white text-sm font-semibold"
            >
              Delete my data
            </button>
          </div>
        }
      >
        <p className="text-sm text-[#5A657A] leading-relaxed">
          This clears your saved check-in history and planner tasks stored locally in your browser.
          You can reload the sample dataset anytime with &ldquo;Reset demo data.&rdquo;
        </p>
      </ModalSheet>

      {/* Reset Demo Data Confirmation Modal */}
      <ModalSheet
        open={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        title="Reset prototype demo data?"
        subtitle="Restores Alex's initial tasks, trends, check-ins, and settings."
        maxWidthClass="max-w-md"
        footer={
          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => setConfirmResetOpen(false)}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-[#DCE1EC] bg-white hover:bg-[#F6F7FB] text-sm font-semibold text-[#253047]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onResetDemoData();
                setConfirmResetOpen(false);
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#24324A] hover:bg-[#172338] text-white text-sm font-semibold"
            >
              Reset demo data
            </button>
          </div>
        }
      >
        <p className="text-sm text-[#5A657A] leading-relaxed">
          Your local changes will be replaced with the fresh MindShield alpha walkthrough dataset
          (wellbeing signal 32/100, 4 deadlines, and 3 focus items).
        </p>
      </ModalSheet>

      {/* Contact Support Modal */}
      <ModalSheet
        open={contactOpen}
        onClose={() => {
          setContactOpen(false);
          setContactError(null);
        }}
        title="Contact MindShield support"
        subtitle="Prototype feedback & student support inquiries"
        maxWidthClass="max-w-md"
        footer={
          <div className="flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => {
                setContactOpen(false);
                setContactError(null);
              }}
              className="min-h-[44px] px-4 py-2 rounded-[14px] border border-[#DCE1EC] bg-white hover:bg-[#F6F7FB] text-sm font-semibold text-[#253047]"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="contact-support-form"
              className="min-h-[44px] px-5 py-2 rounded-[14px] bg-[#24324A] hover:bg-[#172338] text-white text-sm font-semibold"
            >
              Send message
            </button>
          </div>
        }
      >
        <form id="contact-support-form" onSubmit={handleSendContact} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="support-topic-select"
              className="block text-sm font-semibold text-[#253047] mb-1.5"
            >
              Topic
            </label>
            <select
              id="support-topic-select"
              value={contactTopic}
              onChange={(e) => setContactTopic(e.target.value)}
              className="w-full min-h-[46px] px-3.5 rounded-[14px] border border-[#DCE1EC] bg-white text-sm text-[#253047]"
            >
              <option>Feedback on prototype</option>
              <option>Privacy &amp; data question</option>
              <option>Accessibility suggestion</option>
              <option>Campus integration inquiry</option>
            </select>
          </div>
          <div>
            <label
              htmlFor="support-message-input"
              className="block text-sm font-semibold text-[#253047] mb-1.5"
            >
              Message
            </label>
            <textarea
              id="support-message-input"
              rows={3}
              value={contactNote}
              onChange={(e) => {
                setContactNote(e.target.value);
                if (contactError) setContactError(null);
              }}
              aria-invalid={Boolean(contactError)}
              placeholder="Share what would make MindShield more helpful..."
              className={`w-full px-3.5 py-2.5 rounded-[14px] border bg-white text-sm text-[#253047] placeholder:text-[#7B8496] resize-none ${
                contactError ? 'border-[#C97B5A]' : 'border-[#DCE1EC]'
              }`}
            />
            {contactError && (
              <p role="alert" className="mt-1.5 text-xs font-semibold text-[#8F4A2F] flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{contactError}</span>
              </p>
            )}
          </div>
        </form>
      </ModalSheet>
    </div>
  );
}
