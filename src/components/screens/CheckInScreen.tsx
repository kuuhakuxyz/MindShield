import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CalendarHeart,
  CheckCircle2,
  CloudRain,
  Coffee,
  Frown,
  Meh,
  Smile,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  CheckInEntry,
  MoodOption,
  SleepRangeOption,
  WellnessSignalResult,
  WorkloadFeelOption,
} from '../../types/mindshield';
import { validateCheckInInput } from '../../utils/wellnessEngine';
import { SupportEscalationCard } from '../ui/SupportEscalationCard';

interface CheckInScreenProps {
  userFirstName?: string;
  checkIns: CheckInEntry[];
  signal: WellnessSignalResult;
  onSubmitCheckIn: (entry: {
    mood: MoodOption;
    sleep: SleepRangeOption;
    workload: WorkloadFeelOption;
    note?: string;
  }) => void;
  onDeleteCheckIn: (id: string) => void;
  onGoHome: () => void;
  onOpenSupport: () => void;
}

const MOOD_OPTIONS: {
  value: MoodOption;
  Icon: React.ComponentType<{ className?: string }>;
  tint: string;
  activeTint: string;
}[] = [
  {
    value: 'Great',
    Icon: Sparkles,
    tint: 'bg-[#DDF5E9]/60 text-[#2D6E52]',
    activeTint: 'bg-[#4D9B79] text-white',
  },
  {
    value: 'Good',
    Icon: Smile,
    tint: 'bg-[#E3F0FC]/70 text-[#356396]',
    activeTint: 'bg-[#6B9DD4] text-white',
  },
  {
    value: 'Okay',
    Icon: Meh,
    tint: 'bg-[#E9E5FF]/60 text-[#5547B8]',
    activeTint: 'bg-[#8578E8] text-white',
  },
  {
    value: 'Tired',
    Icon: Coffee,
    tint: 'bg-[#FBF8F3] text-[#8F5B3C]',
    activeTint: 'bg-[#B37A4C] text-white',
  },
  {
    value: 'Stressed',
    Icon: CloudRain,
    tint: 'bg-[#F6E6DF]/70 text-[#8F4A2F]',
    activeTint: 'bg-[#C97B5A] text-white',
  },
];

const SLEEP_OPTIONS: SleepRangeOption[] = [
  'Less than 5 hours',
  '5–6 hours',
  '6–7 hours',
  '7–8 hours',
  'More than 8 hours',
];

const WORKLOAD_OPTIONS: WorkloadFeelOption[] = [
  'Light',
  'Manageable',
  'Busy',
  'Overwhelming',
];

export function CheckInScreen({
  userFirstName = 'Alex',
  checkIns,
  signal,
  onSubmitCheckIn,
  onDeleteCheckIn,
  onGoHome,
  onOpenSupport,
}: CheckInScreenProps) {
  const [mood, setMood] = useState<MoodOption | null>(null);
  const [sleep, setSleep] = useState<SleepRangeOption | null>('7–8 hours');
  const [workload, setWorkload] = useState<WorkloadFeelOption | null>('Manageable');
  const [note, setNote] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedEntry, setSubmittedEntry] = useState<{
    mood: MoodOption;
    sleep: SleepRangeOption;
    workload: WorkloadFeelOption;
    note?: string;
  } | null>(null);

  const weeklyCheckInCount = Math.min(7, checkIns.length);
  const answeredSteps = [mood, sleep, workload].filter(Boolean).length;
  const moodNeedsAttention = Boolean(errorMessage) && !mood;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckInInput({ mood, sleep, workload });
    if (!validation.valid) {
      setErrorMessage(
        validation.message ?? "Your check-in wasn't saved yet. Try again."
      );
      return;
    }

    const payload = {
      mood: mood!,
      sleep: sleep!,
      workload: workload!,
      note: note.trim() || undefined,
    };
    setErrorMessage(null);
    onSubmitCheckIn(payload);
    setSubmittedEntry(payload);
  };

  const handleResetForm = () => {
    setSubmittedEntry(null);
    setMood(null);
    setNote('');
    setErrorMessage(null);
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] sm:text-[28px] font-extrabold tracking-tight text-[#172338]">
            How are you feeling today?
          </h1>
          <p className="text-[15px] text-[#7B8496] mt-0.5">
            A quick check-in helps us understand the bigger picture.
          </p>
        </div>

        {/* Non-guilt check-in rhythm indicator */}
        <div className="flex items-center gap-2 text-xs font-medium text-[#5A657A]">
          <CalendarHeart className="w-4 h-4 text-[#4D9B79] shrink-0" aria-hidden="true" />
          <span className="tabular-nums">
            {weeklyCheckInCount} check-in{weeklyCheckInCount === 1 ? '' : 's'} this week · No streak pressure
          </span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Main Check-in Flow */}
        <div className="lg:col-span-7 space-y-5">
          {submittedEntry ? (
            <section
              aria-label="Check-in confirmation"
              className="rounded-[24px] bg-white border border-[#E9ECF2] p-6 space-y-5"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#DDF5E9] text-[#2D6E52] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#172338]">
                    Thanks for checking in, {userFirstName}.
                  </h2>
                  <p className="text-sm text-[#5A657A] mt-1 leading-relaxed">
                    Your dashboard and wellbeing signal ({signal.score} / 100 · {signal.statusLabel})
                    have been updated with today&apos;s snapshot.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F6F7FB] border border-[#E9ECF2] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <span className="text-xs text-[#7B8496] block">Mood</span>
                  <span className="text-[15px] font-bold text-[#172338]">
                    {submittedEntry.mood}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#7B8496] block">Sleep</span>
                  <span className="text-[15px] font-bold text-[#172338]">
                    {submittedEntry.sleep}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#7B8496] block">Workload</span>
                  <span className="text-[15px] font-bold text-[#172338]">
                    {submittedEntry.workload}
                  </span>
                </div>
                {submittedEntry.note && (
                  <div className="sm:col-span-3 pt-2 border-t border-[#E9ECF2]">
                    <span className="text-xs text-[#7B8496] block">Your note</span>
                    <p className="text-sm text-[#253047] mt-0.5 leading-relaxed">
                      &ldquo;{submittedEntry.note}&rdquo;
                    </p>
                  </div>
                )}
              </div>

              {signal.shouldShowSupportEscalation && (
                <SupportEscalationCard onOpenSupport={onOpenSupport} compact />
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onGoHome}
                  className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#24324A] hover:bg-[#172338] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                >
                  <span>Back to dashboard</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="min-h-[46px] px-4 py-2.5 rounded-xl bg-[#F6F7FB] hover:bg-[#E9ECF2] text-[#24324A] text-sm font-semibold transition-colors"
                >
                  Update today&apos;s check-in
                </button>
              </div>
            </section>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[22px] bg-white border border-[#E9ECF2] p-5 sm:p-6 space-y-6 shadow-[0_4px_18px_rgba(36,50,74,0.03)]"
            >
              {/* Visibility of System Status: Quick progress header */}
              <div className="space-y-2 pb-1">
                <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
                  <span className="text-[#5E687B]">
                    {answeredSteps} of 3 quick prompts answered
                  </span>
                  <span className={answeredSteps === 3 ? 'text-[#235D44]' : 'text-[#483BA8]'}>
                    {answeredSteps === 3 ? 'Ready to save' : '1 tap left'}
                  </span>
                </div>
                <div
                  className="h-1.5 w-full rounded-full bg-[#EFF2F7] overflow-hidden"
                  role="progressbar"
                  aria-valuenow={Math.round((answeredSteps / 3) * 100)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Check-in completion progress"
                >
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${
                      answeredSteps === 3 ? 'bg-[#4D9B79]' : 'bg-[#8578E8]'
                    }`}
                    style={{ width: `${Math.round((answeredSteps / 3) * 100)}%` }}
                  />
                </div>
              </div>

              {/* Step 1: Mood */}
              <div
                className={
                  moodNeedsAttention
                    ? 'rounded-[16px] bg-[#FBF8F3] border border-[#E5CBB9] p-3.5 -mx-1'
                    : ''
                }
              >
                <fieldset className="space-y-3">
                  <legend className="text-[16px] font-bold text-[#172338] mb-3">
                    1. How are you feeling right now?
                  </legend>
                <div
                  className="grid grid-cols-5 gap-1.5 sm:gap-2"
                  role="radiogroup"
                  aria-label="Mood selection"
                >
                  {MOOD_OPTIONS.map((opt) => {
                    const Icon = opt.Icon;
                    const selected = mood === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => {
                          setMood(opt.value);
                          setErrorMessage(null);
                        }}
                        className={`min-h-[78px] rounded-2xl px-1 py-2.5 flex flex-col items-center justify-center gap-1.5 border transition-all ${
                          selected
                            ? 'border-[#24324A] bg-[#24324A]/5 shadow-xs'
                            : 'border-[#E9ECF2] bg-[#FAFBFD] hover:border-[#CBD3E1]'
                        }`}
                      >
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                            selected ? opt.activeTint : opt.tint
                          }`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <span
                          className={`text-[11px] sm:text-xs leading-tight ${
                            selected ? 'font-bold text-[#172338]' : 'font-medium text-[#5A657A]'
                          }`}
                        >
                          {opt.value}
                        </span>
                      </button>
                    );
                  })}
                </div>
                </fieldset>
              </div>

              {/* Step 2: Sleep */}
              <div className="pt-5 border-t border-[#EFF2F7]">
                <fieldset className="space-y-3">
                  <legend className="text-[16px] font-bold text-[#172338] mb-3">
                    2. How did you sleep last night?
                  </legend>
                  <div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                    role="radiogroup"
                    aria-label="Sleep duration"
                  >
                    {SLEEP_OPTIONS.map((opt) => {
                      const selected = sleep === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => {
                            setSleep(opt);
                            setErrorMessage(null);
                          }}
                          className={`min-h-[46px] px-4 py-2.5 rounded-xl text-sm font-semibold text-left border transition-colors ${
                            selected
                              ? 'bg-[#E3F0FC] border-[#6B9DD4] text-[#172338]'
                              : 'bg-[#FAFBFD] border-[#E9ECF2] text-[#4A5568] hover:border-[#CBD3E1]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>

              {/* Step 3: Workload */}
              <div className="pt-5 border-t border-[#EFF2F7]">
                <fieldset className="space-y-3">
                  <legend className="text-[16px] font-bold text-[#172338] mb-3">
                    3. How does your workload feel today?
                  </legend>
                  <div
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                    role="radiogroup"
                    aria-label="Workload feel"
                  >
                    {WORKLOAD_OPTIONS.map((opt) => {
                      const selected = workload === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => {
                            setWorkload(opt);
                            setErrorMessage(null);
                          }}
                          className={`min-h-[46px] px-3 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                            selected
                              ? 'bg-[#E9E5FF] border-[#8578E8] text-[#172338]'
                              : 'bg-[#FAFBFD] border-[#E9ECF2] text-[#4A5568] hover:border-[#CBD3E1]'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              </div>

              {/* Step 4: Optional Note */}
              <div className="space-y-2 pt-4 border-t border-[#EFF2F7]">
                <label
                  htmlFor="checkin-note-input"
                  className="block text-[16px] font-bold text-[#172338]"
                >
                  4. Anything you&apos;d like to note?
                </label>
                <textarea
                  id="checkin-note-input"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="What's on your mind? (optional)"
                  className="w-full px-3.5 py-3 rounded-xl border border-[#DCE1EC] bg-[#FAFBFD] text-sm text-[#253047] placeholder:text-[#9AA2B1] resize-none"
                />
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-xl bg-[#FBF8F3] border border-[#E5CBB9] px-4 py-3 flex items-center gap-2.5 text-sm font-medium text-[#8F4A2F]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#7B8496]">
                  Takes ~10 seconds · Saved privately on your device
                </p>
                <button
                  type="submit"
                  className="w-full sm:w-auto min-h-[48px] px-6 py-2.5 rounded-xl bg-[#24324A] hover:bg-[#172338] text-white text-sm font-semibold transition-colors"
                >
                  Save check-in
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Check-in History Column */}
        <aside className="lg:col-span-5 space-y-4" aria-labelledby="checkin-history-heading">
          <section className="rounded-[24px] bg-white border border-[#E9ECF2] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 id="checkin-history-heading" className="text-[17px] font-bold text-[#172338]">
                Recent check-ins
              </h2>
              <span className="text-xs text-[#7B8496] tabular-nums">
                {checkIns.length} saved
              </span>
            </div>

            {checkIns.length === 0 ? (
              <div className="py-6 text-center space-y-1.5">
                <Frown className="w-6 h-6 text-[#9AA2B1] mx-auto" aria-hidden="true" />
                <p className="text-sm font-semibold text-[#253047]">No check-ins recorded yet</p>
                <p className="text-xs text-[#7B8496]">
                  Your recent reflections will appear here once you save your first check-in.
                </p>
              </div>
            ) : (
              <ol className="space-y-3">
                {checkIns.slice(0, 6).map((entry) => (
                  <li
                    key={entry.id}
                    className="rounded-[16px] bg-[#FAFBFD] border border-[#EFF2F7] p-3.5 space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2 text-xs">
                      <div>
                        <span className="font-bold text-[#172338] block">{entry.dateLabel}</span>
                        <span className="text-[#5E687B] font-medium">
                          {entry.mood} · {entry.sleep} · {entry.workload}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteCheckIn(entry.id)}
                        aria-label={`Remove check-in from ${entry.dateLabel}`}
                        className="min-h-[36px] min-w-[36px] -mr-1.5 -mt-1.5 rounded-[10px] text-[#6E788B] hover:text-[#8F4A2F] hover:bg-[#FBF8F3] flex items-center justify-center transition-colors shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    {entry.note && (
                      <p className="text-[13px] text-[#4A5568] leading-relaxed">
                        &ldquo;{entry.note}&rdquo;
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            )}
          </section>

          <div className="rounded-[20px] bg-[#FBF8F3] border border-[#EDE3D5] p-4 space-y-1">
            <p className="text-xs font-bold text-[#172338]">Gentle reminder</p>
            <p className="text-xs text-[#5A657A] leading-relaxed">
              Check-ins are purely for your own reflection and wellness signals—never a clinical
              test or academic evaluation. Skip days whenever you need.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
