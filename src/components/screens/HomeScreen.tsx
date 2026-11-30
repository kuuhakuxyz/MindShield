import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  Moon,
  RotateCcw,
  Smartphone,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from 'recharts';
import {
  CheckInEntry,
  DailyTrendPoint,
  DigitalHabitsData,
  FocusTask,
  PersonalizedNudge,
  PlannerTask,
  TabId,
  UserAccount,
  WellnessSignalResult,
} from '../../types/mindshield';
import { STUDENT_PROFILE } from '../../data/seedData';
import { formatMinutesToHours } from '../../utils/wellnessEngine';
import { RiskGauge } from '../ui/RiskGauge';
import { SupportEscalationCard } from '../ui/SupportEscalationCard';

interface HomeScreenProps {
  user?: UserAccount;
  signal: WellnessSignalResult;
  scoreDeltaNotice: { delta: number; reason: string } | null;
  focusTasks: FocusTask[];
  plannerTasks: PlannerTask[];
  digitalHabits: DigitalHabitsData;
  nudge: PersonalizedNudge;
  weeklyTrend: DailyTrendPoint[];
  latestCheckIn: CheckInEntry | undefined;
  showNudges: boolean;
  onToggleFocusTask: (id: string) => void;
  onAcceptNudge: () => void;
  onDismissNudge: () => void;
  onResetNudge: () => void;
  onNavigate: (tab: TabId) => void;
  onOpenCalculation: () => void;
  onOpenGuide: () => void;
  onOpenSupport: () => void;
}

export function HomeScreen({
  user,
  signal,
  scoreDeltaNotice,
  focusTasks,
  plannerTasks,
  digitalHabits,
  nudge,
  weeklyTrend,
  latestCheckIn,
  showNudges,
  onToggleFocusTask,
  onAcceptNudge,
  onDismissNudge,
  onResetNudge,
  onNavigate,
  onOpenCalculation,
  onOpenGuide,
  onOpenSupport,
}: HomeScreenProps) {
  const completedFocusCount = focusTasks.filter((t) => t.completed).length;
  const totalFocusCount = focusTasks.length;
  const focusProgressPercent =
    totalFocusCount > 0 ? Math.round((completedFocusCount / totalFocusCount) * 100) : 0;

  const pendingPlannerCount = plannerTasks.filter((t) => !t.completed).length;
  const highPriorityDueSoon = plannerTasks.filter(
    (t) => !t.completed && (t.dueDay === 'Tue' || t.priority === 'high')
  ).length;

  const sleepDisplay =
    latestCheckIn?.dateLabel === 'Today' ? latestCheckIn.sleep : '7h 20m';
  const sleepSubtext =
    latestCheckIn?.dateLabel === 'Today'
      ? 'Updated from check-in'
      : 'Near your usual routine';

  const weeklyChartData = weeklyTrend.map((pt, idx) =>
    idx === weeklyTrend.length - 1 ? { ...pt, riskScore: signal.score } : pt
  );

  const deltaAbs = Math.abs(signal.deltaFromLastWeek);
  const deltaText =
    signal.deltaFromLastWeek < 0
      ? `↓ ${deltaAbs} points from last week`
      : signal.deltaFromLastWeek > 0
      ? `↑ ${deltaAbs} points from last week`
      : 'Steady compared to last week';

  return (
    <div className="space-y-5">
      {/* Header */}
      <header className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-[22px] sm:text-[28px] font-extrabold tracking-tight text-[#172338] leading-tight flex items-center gap-1.5">
            <span className="truncate">
              Good morning, {user?.firstName ?? STUDENT_PROFILE.firstName}
            </span>
            <Sun
              className="w-5 h-5 sm:w-6 sm:h-6 text-[#D89B3C] shrink-0"
              aria-hidden="true"
            />
          </h1>
          <p className="text-[14px] sm:text-[15px] text-[#5E687B] mt-0.5">
            Let&apos;s make today a little lighter.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenGuide}
            aria-label="How MindShield works"
            className="lg:hidden min-h-[44px] min-w-[44px] rounded-[14px] bg-white border border-[#E9ECF2] text-[#525D72] hover:text-[#172338] active:scale-95 flex items-center justify-center transition-all"
          >
            <HelpCircle className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            aria-label="Open profile and settings"
            className="min-h-[44px] min-w-[44px] rounded-[14px] bg-[#24324A] hover:bg-[#172338] active:scale-95 text-white text-sm font-bold flex items-center justify-center transition-all"
          >
            {user?.initials ?? STUDENT_PROFILE.initials}
          </button>
        </div>
      </header>

      {/* Compassionate Support Escalation Banner when elevated */}
      {signal.shouldShowSupportEscalation && (
        <SupportEscalationCard onOpenSupport={onOpenSupport} />
      )}

      {/* Main Responsive Grid: 1 col mobile, 12-col structured grid on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Primary Column */}
        <div className="lg:col-span-7 space-y-5">
          {/* Burnout Risk / Wellbeing Signal Card */}
          <section
            aria-labelledby="wellbeing-signal-heading"
            className="rounded-[22px] bg-white border border-[#E9ECF2] p-5 sm:p-6 shadow-[0_6px_24px_rgba(36,50,74,0.04)]"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  id="wellbeing-signal-heading"
                  className="text-[16px] font-bold text-[#172338] whitespace-nowrap"
                >
                  Your wellbeing signal
                </h2>
                <button
                  type="button"
                  onClick={onOpenCalculation}
                  className="min-h-[36px] px-3 py-1 rounded-[12px] text-xs font-semibold text-[#483BA8] bg-[#E9E5FF]/70 hover:bg-[#E9E5FF] active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
                >
                  How is this calculated?
                </button>
              </div>
              <p className="text-xs text-[#5E687B]">
                Approximate wellness indicator · Not a medical assessment
              </p>
            </div>

            <div className="mt-3">
              <RiskGauge
                score={signal.score}
                level={signal.level}
                statusLabel={signal.statusLabel}
              />
            </div>

            <div className="mt-3 text-center space-y-1.5">
              <p className="text-[15px] font-semibold text-[#172338]">
                {signal.supportingText}
              </p>
              <p
                className={`text-[13px] font-semibold tabular-nums ${
                  signal.deltaFromLastWeek > 0 ? 'text-[#823F25]' : 'text-[#2D6E52]'
                }`}
              >
                {deltaText}
              </p>

              {scoreDeltaNotice && scoreDeltaNotice.delta !== 0 && (
                <p className="text-xs text-[#483BA8] font-semibold pt-0.5">
                  Updated {scoreDeltaNotice.delta > 0 ? `+${scoreDeltaNotice.delta}` : scoreDeltaNotice.delta} pts · {scoreDeltaNotice.reason}
                </p>
              )}
            </div>

            <div className="mt-5 pt-4 border-t border-[#E9ECF2] flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-[#5E687B]">
                {latestCheckIn ? (
                  <span>
                    Last check-in:{' '}
                    <strong className="text-[#172338] font-bold">{latestCheckIn.mood}</strong> ·{' '}
                    {latestCheckIn.dateLabel}
                  </span>
                ) : (
                  <span>No check-in logged yet</span>
                )}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('insights')}
                className="min-h-[44px] px-5 py-2.5 rounded-[14px] bg-[#24324A] hover:bg-[#172338] active:scale-[0.98] text-white text-sm font-semibold inline-flex items-center gap-2 transition-all whitespace-nowrap"
              >
                <span>View insights</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* Today's Wellness Summary — 3 compact tinted metric cards with uniform baseline */}
          <section aria-label="Today's wellness summary">
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5">
              {/* Sleep */}
              <button
                type="button"
                onClick={() => onNavigate('insights')}
                className="text-left rounded-[20px] bg-[#E3F0FC]/70 hover:bg-[#E3F0FC] active:scale-[0.98] border border-[#D4E6F8] p-3 sm:p-4 transition-all flex flex-col justify-start min-h-[118px]"
              >
                <div className="flex items-center gap-1.5 text-[#2E5988]">
                  <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-bold leading-none">
                    Sleep
                  </span>
                </div>
                <p className="text-[18px] sm:text-[22px] font-extrabold text-[#172338] leading-tight tabular-nums mt-3">
                  {sleepDisplay}
                </p>
                <p className="text-[11px] sm:text-xs text-[#3C506B] mt-1 leading-snug">
                  {sleepSubtext}
                </p>
              </button>

              {/* Screen Time */}
              <button
                type="button"
                onClick={() => onNavigate('insights')}
                className="text-left rounded-[20px] bg-[#E9E5FF]/70 hover:bg-[#E9E5FF] active:scale-[0.98] border border-[#DBD4FC] p-3 sm:p-4 transition-all flex flex-col justify-start min-h-[118px]"
              >
                <div className="flex items-center gap-1.5 text-[#483BA8]">
                  <Smartphone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-bold leading-none">
                    Screen
                  </span>
                </div>
                <p className="text-[18px] sm:text-[22px] font-extrabold text-[#172338] leading-tight tabular-nums mt-3">
                  {formatMinutesToHours(digitalHabits.totalMinutes)}
                </p>
                <p className="text-[11px] sm:text-xs text-[#4B4177] mt-1 leading-snug">
                  {formatMinutesToHours(digitalHabits.recreationalMinutes)} recreational
                </p>
              </button>

              {/* Workload */}
              <button
                type="button"
                onClick={() => onNavigate('planner')}
                className="text-left rounded-[20px] bg-[#DDF5E9]/75 hover:bg-[#DDF5E9] active:scale-[0.98] border border-[#C6EBD8] p-3 sm:p-4 transition-all flex flex-col justify-start min-h-[118px]"
              >
                <div className="flex items-center gap-1.5 text-[#235D44]">
                  <ClipboardList className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-bold leading-none">
                    Workload
                  </span>
                </div>
                <p className="text-[18px] sm:text-[22px] font-extrabold text-[#172338] leading-tight tabular-nums mt-3">
                  {totalFocusCount} tasks
                </p>
                <p className="text-[11px] sm:text-xs text-[#285440] mt-1 leading-snug">
                  {highPriorityDueSoon > 0
                    ? `${Math.min(1, highPriorityDueSoon)} due soon`
                    : `${pendingPlannerCount} this week`}
                </p>
              </button>
            </div>
          </section>

          {/* Personalized Nudge */}
          {showNudges && nudge.status !== 'dismissed' && (
            <section
              aria-labelledby="nudge-heading"
              className="rounded-[22px] bg-[#FBF8F3] border border-[#EDE3D5] p-5"
            >
              {nudge.status === 'active' ? (
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-2xl bg-[#EFE6D8] text-[#7D5836] flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2
                        id="nudge-heading"
                        className="text-[15px] font-bold text-[#172338] leading-snug"
                      >
                        {nudge.observation}
                      </h2>
                      <p className="text-sm text-[#4A5568] mt-1 leading-relaxed">
                        {nudge.suggestion}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 pt-1 pl-0 sm:pl-12">
                    <button
                      type="button"
                      onClick={onAcceptNudge}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-[#24324A] hover:bg-[#172338] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      Try this tonight
                    </button>
                    <button
                      type="button"
                      onClick={onDismissNudge}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-[#F3EFE8] text-[#5A657A] border border-[#E2D9CB] text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-2xl bg-[#DDF5E9] text-[#2D6E52] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 id="nudge-heading" className="text-[15px] font-bold text-[#172338]">
                        Wind-down goal set for tonight
                      </h2>
                      <p className="text-sm text-[#4A5568] mt-0.5">
                        20-minute screen-free break planned before bed. Nice gentle step.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={onResetNudge}
                    aria-label="Undo wind-down goal"
                    className="min-h-[40px] px-2.5 py-1.5 rounded-xl text-xs font-semibold text-[#7B8496] hover:text-[#172338] hover:bg-white inline-flex items-center gap-1 transition-colors shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Undo</span>
                  </button>
                </div>
              )}
            </section>
          )}
        </div>

        {/* Right Secondary Column */}
        <div className="lg:col-span-5 space-y-5">
          {/* Today's Focus */}
          <section
            aria-labelledby="todays-focus-heading"
            className="rounded-[22px] bg-white border border-[#E9ECF2] p-5 shadow-[0_4px_18px_rgba(36,50,74,0.03)]"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2
                  id="todays-focus-heading"
                  className="text-[17px] font-bold text-[#172338]"
                >
                  Today&apos;s focus
                </h2>
                <p className="text-xs text-[#5E687B] mt-0.5 tabular-nums">
                  {totalFocusCount === 0
                    ? 'No focus items queued'
                    : `${completedFocusCount} of ${totalFocusCount} tasks completed`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('planner')}
                className="min-h-[40px] px-3 py-1.5 rounded-[12px] text-xs font-semibold text-[#24324A] hover:bg-[#F6F7FB] transition-colors whitespace-nowrap"
              >
                Open planner
              </button>
            </div>

            {totalFocusCount === 0 ? (
              <div className="mt-4 rounded-[16px] bg-[#FAFBFD] border border-[#EFF2F7] p-5 text-center space-y-2">
                <p className="text-sm font-bold text-[#172338]">Your focus list is clear.</p>
                <p className="text-xs text-[#5E687B]">
                  Pick one small item from your planner to keep today light and steady.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('planner')}
                  className="mt-1 min-h-[40px] px-4 py-2 rounded-[12px] bg-[#24324A] hover:bg-[#172338] text-white text-xs font-semibold transition-colors"
                >
                  Plan a study task
                </button>
              </div>
            ) : (
              <>
                {/* Thin progress bar */}
                <div
                  className="mt-3.5 h-2 w-full rounded-full bg-[#EFF2F7] overflow-hidden"
                  role="progressbar"
                  aria-valuenow={focusProgressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Today's focus completion"
                >
                  <div
                    className="h-full rounded-full bg-[#4D9B79] transition-all duration-300"
                    style={{ width: `${focusProgressPercent}%` }}
                  />
                </div>

                <ul className="mt-4 divide-y divide-[#EFF2F7]">
                  {focusTasks.map((task) => (
                    <li key={task.id} className="py-2 first:pt-1 last:pb-0">
                      <button
                        type="button"
                        onClick={() => onToggleFocusTask(task.id)}
                        aria-pressed={task.completed}
                        aria-label={`${task.completed ? 'Mark incomplete' : 'Mark complete'}: ${task.subject} — ${task.title}`}
                        className="w-full min-h-[50px] flex items-center gap-3 text-left rounded-[14px] px-2 py-1.5 hover:bg-[#F6F7FB] active:scale-[0.99] transition-all group"
                      >
                        <span
                          className={`w-6 h-6 rounded-[8px] border flex items-center justify-center shrink-0 transition-colors ${
                            task.completed
                              ? 'bg-[#4D9B79] border-[#4D9B79] text-white'
                              : 'border-[#C5CEDE] bg-white group-hover:border-[#8578E8]'
                          }`}
                        >
                          {task.completed && <Check className="w-3.5 h-3.5 stroke-[2.75]" />}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p
                            className={`text-[15px] font-semibold leading-snug ${
                              task.completed
                                ? 'line-through text-[#6E788B]'
                                : 'text-[#172338]'
                            }`}
                          >
                            {task.title}
                          </p>
                          <p className="text-xs text-[#5E687B] mt-0.5 truncate">
                            {task.subject}
                          </p>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          {/* Weekly Summary Preview */}
          <section
            aria-labelledby="weekly-preview-heading"
            className="rounded-[24px] bg-white border border-[#E9ECF2] p-5 shadow-[0_4px_20px_rgba(36,50,74,0.03)]"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2
                  id="weekly-preview-heading"
                  className="text-[17px] font-bold text-[#172338]"
                >
                  7-day wellness trend
                </h2>
                <p className="text-xs text-[#7B8496] mt-0.5">
                  Mon–Sun signal pattern · Lower is calmer
                </p>
              </div>
              <span className="text-sm font-bold text-[#4D9B79] tabular-nums">
                {signal.score} today
              </span>
            </div>

            <div className="h-[136px] w-full mt-3" aria-label="7-day wellness trend mini chart">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={weeklyChartData}
                  margin={{ top: 8, right: 12, left: 12, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="miniTrendFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8578E8" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#8578E8" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="day"
                    interval={0}
                    padding={{ left: 6, right: 6 }}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#7B8496', fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#172338',
                      border: 'none',
                      borderRadius: '12px',
                      color: '#FFFFFF',
                      fontSize: '12px',
                      padding: '8px 10px',
                    }}
                    formatter={(val) => [`${val} / 100`, 'Wellness signal']}
                  />
                  <Area
                    type="monotone"
                    dataKey="riskScore"
                    stroke="#8578E8"
                    strokeWidth={2.5}
                    fill="url(#miniTrendFill)"
                    isAnimationActive={false}
                    dot={{ r: 3.5, fill: '#FFFFFF', stroke: '#8578E8', strokeWidth: 2 }}
                    activeDot={{ r: 5, fill: '#24324A' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-3 pt-3 border-t border-[#E9ECF2] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onNavigate('checkin')}
                className="min-h-[44px] px-3.5 py-2 rounded-xl text-sm font-semibold text-[#5547B8] hover:bg-[#E9E5FF]/50 transition-colors whitespace-nowrap"
              >
                10-sec check-in
              </button>
              <button
                type="button"
                onClick={() => onNavigate('insights')}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F6F7FB] hover:bg-[#E9ECF2] text-[#24324A] text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <span>See weekly insights</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* Subtle SDG & Transparency footer strip */}
          <div className="rounded-[20px] bg-white/75 border border-[#E9ECF2] px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs text-[#7B8496] min-w-0">
              <BookOpen className="w-4 h-4 text-[#4D9B79] shrink-0" aria-hidden="true" />
              <span className="truncate">Supporting SDG 3 Well-being &amp; SDG 4 Quality Education</span>
            </div>
            <button
              type="button"
              onClick={onOpenGuide}
              className="text-xs font-semibold text-[#24324A] hover:underline whitespace-nowrap shrink-0 min-h-[36px] px-1"
            >
              Learn more
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
