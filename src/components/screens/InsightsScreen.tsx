import React, { useState } from 'react';
import {
  Bell,
  CalendarClock,
  Check,
  HeartHandshake,
  Lightbulb,
  Moon,
  RotateCcw,
  Smartphone,
  TrendingDown,
  X,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  DailyTrendPoint,
  DayKey,
  DigitalHabitsData,
  InsightItem,
  PlannerTask,
  WellnessSignalResult,
} from '../../types/mindshield';
import {
  calculateAverageSleep,
  formatMinutesToHours,
} from '../../utils/wellnessEngine';
import { SupportEscalationCard } from '../ui/SupportEscalationCard';

interface InsightsScreenProps {
  signal: WellnessSignalResult;
  weeklyTrend: DailyTrendPoint[];
  digitalHabits: DigitalHabitsData;
  plannerTasks: PlannerTask[];
  insights: InsightItem[];
  windDownReminderEnabled: boolean;
  onEnableWindDownReminder: () => void;
  onDismissInsight: (id: string) => void;
  onRestoreInsights: () => void;
  onOpenCalculation: () => void;
  onOpenSupport: () => void;
}

export function InsightsScreen({
  signal,
  weeklyTrend,
  digitalHabits,
  plannerTasks,
  insights,
  windDownReminderEnabled,
  onEnableWindDownReminder,
  onDismissInsight,
  onRestoreInsights,
  onOpenCalculation,
  onOpenSupport,
}: InsightsScreenProps) {
  const [selectedDay, setSelectedDay] = useState<DayKey>('Sun');

  const chartData = weeklyTrend.map((pt, idx) =>
    idx === weeklyTrend.length - 1 ? { ...pt, riskScore: signal.score } : pt
  );

  const selectedPoint =
    chartData.find((d) => d.day === selectedDay) ?? chartData[chartData.length - 1];

  const avgSleep = calculateAverageSleep(chartData.map((d) => d.sleepHours));
  const studyPct = Math.round((digitalHabits.studyMinutes / digitalHabits.totalMinutes) * 100);
  const recPct = 100 - studyPct;

  const completedTasksCount = plannerTasks.filter((t) => t.completed).length + 5; // seed weekly completed + newly checked
  const upcomingDeadlinesCount = plannerTasks.filter((t) => !t.completed).length;

  const visibleInsights = insights.filter((i) => !i.dismissed);
  const hasDismissedInsights = insights.some((i) => i.dismissed);

  return (
    <div className="space-y-5">
      {/* Header */}
      <header className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-[24px] sm:text-[28px] font-extrabold tracking-tight text-[#172338]">
            Your insights
          </h1>
          <p className="text-[14px] sm:text-[15px] text-[#5E687B] mt-0.5">
            Small patterns can reveal a lot.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCalculation}
          className="min-h-[42px] px-3.5 py-2 rounded-[14px] bg-white border border-[#E9ECF2] hover:bg-[#F6F7FB] active:scale-[0.98] text-xs sm:text-sm font-semibold text-[#24324A] transition-all whitespace-nowrap shrink-0"
        >
          How signals work
        </button>
      </header>

      {/* Support escalation when elevated */}
      {signal.shouldShowSupportEscalation && (
        <SupportEscalationCard onOpenSupport={onOpenSupport} />
      )}

      {/* Weekly Risk Trend */}
      <section
        aria-labelledby="weekly-trend-title"
        className="rounded-[22px] bg-white border border-[#E9ECF2] p-5 sm:p-6 shadow-[0_4px_18px_rgba(36,50,74,0.03)]"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 id="weekly-trend-title" className="text-[17px] font-bold text-[#172338]">
              Weekly wellness trend
            </h2>
            <p className="text-xs text-[#5E687B] mt-0.5">
              Tap any day below to inspect its score and pattern note
            </p>
          </div>
          <div className="text-right tabular-nums shrink-0">
            <p className="text-2xl font-extrabold text-[#172338] leading-none">
              {signal.score}
              <span className="text-xs font-semibold text-[#5E687B]"> / 100</span>
            </p>
            <p className="text-[11px] font-semibold text-[#2D6E52] mt-1 inline-flex items-center gap-1 whitespace-nowrap">
              <TrendingDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {signal.deltaFromLastWeek <= 0
                  ? `${Math.abs(signal.deltaFromLastWeek)} pts lower`
                  : `${signal.deltaFromLastWeek} pts higher`}
              </span>
            </p>
          </div>
        </div>

        <div className="h-[224px] w-full mt-4" aria-label="Weekly wellness risk trend line chart">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 12, right: 12, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="insightsTrendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8578E8" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#8578E8" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EFF2F7" />
              <ReferenceLine
                y={65}
                stroke="#D99375"
                strokeDasharray="4 4"
                strokeOpacity={0.7}
                label={{
                  value: 'Elevated (65)',
                  position: 'insideTopRight',
                  fill: '#8F4A2F',
                  fontSize: 10,
                }}
              />
              <ReferenceLine
                y={35}
                stroke="#4D9B79"
                strokeDasharray="4 4"
                strokeOpacity={0.65}
                label={{
                  value: 'Low threshold (35)',
                  position: 'insideBottomRight',
                  fill: '#2D6E52',
                  fontSize: 10,
                }}
              />
              <XAxis
                dataKey="day"
                interval={0}
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#5E687B', fontSize: 12 }}
              />
              <YAxis
                domain={[0, 100]}
                ticks={[0, 35, 65, 100]}
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#5E687B', fontSize: 12 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#172338',
                  border: 'none',
                  borderRadius: '12px',
                  color: '#FFFFFF',
                  fontSize: '12px',
                }}
                formatter={(value) => [`${value} / 100`, 'Wellness signal']}
              />
              <Area
                type="monotone"
                dataKey="riskScore"
                stroke="#8578E8"
                strokeWidth={2.75}
                fill="url(#insightsTrendGrad)"
                isAnimationActive={false}
                dot={{ r: 4, fill: '#FFFFFF', stroke: '#8578E8', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: '#24324A' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Selectable Day Strip for touch accessibility */}
        <div
          className="grid grid-cols-7 gap-1.5 mt-4"
          role="tablist"
          aria-label="Inspect day details"
        >
          {chartData.map((pt) => {
            const active = pt.day === selectedDay;
            return (
              <button
                key={pt.day}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDay(pt.day)}
                className={`min-h-[44px] rounded-xl flex flex-col items-center justify-center text-xs transition-colors tabular-nums ${
                  active
                    ? 'bg-[#24324A] text-white font-bold'
                    : 'bg-[#F6F7FB] text-[#5A657A] hover:bg-[#E9ECF2] font-medium'
                }`}
              >
                <span>{pt.day}</span>
                <span className={`text-[11px] ${active ? 'text-white/80' : 'text-[#7B8496]'}`}>
                  {pt.riskScore}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-3.5 rounded-2xl bg-[#F6F7FB] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-semibold text-[#172338]">
            {selectedPoint.fullDay} · Signal {selectedPoint.riskScore}/100
          </span>
          <span className="text-[#5A657A] text-[13px]">{selectedPoint.note}</span>
        </div>
      </section>

      {/* Two-Column Analytics Grid on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Sleep Pattern */}
        <section
          aria-labelledby="sleep-pattern-title"
          className="rounded-[24px] bg-white border border-[#E9ECF2] p-5 sm:p-6 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-[#E3F0FC] text-[#356396] flex items-center justify-center shrink-0">
                  <Moon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 id="sleep-pattern-title" className="text-[17px] font-bold text-[#172338]">
                    Sleep pattern
                  </h2>
                  <p className="text-xs text-[#7B8496]">Past 7 nights</p>
                </div>
              </div>
              <div className="text-right tabular-nums">
                <p className="text-xl font-extrabold text-[#172338]">{avgSleep}h</p>
                <p className="text-xs text-[#7B8496]">weekly average</p>
              </div>
            </div>

            <div className="h-[196px] w-full mt-4" aria-label="Weekly sleep hours bar chart">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 12, right: 6, left: -24, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EFF2F7" />
                  <ReferenceLine
                    y={7}
                    stroke="#4D9B79"
                    strokeDasharray="4 4"
                    strokeOpacity={0.75}
                    label={{
                      value: '7h routine',
                      position: 'insideTopRight',
                      fill: '#2D6E52',
                      fontSize: 10,
                    }}
                  />
                  <XAxis
                    dataKey="day"
                    interval={0}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#5E687B', fontSize: 12 }}
                  />
                  <YAxis
                    domain={[0, 9]}
                    ticks={[0, 3, 6, 9]}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#5E687B', fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#172338',
                      border: 'none',
                      borderRadius: '12px',
                      color: '#FFFFFF',
                      fontSize: '12px',
                    }}
                    formatter={(val) => [`${val} hrs`, 'Sleep']}
                  />
                  <Bar dataKey="sleepHours" radius={[8, 8, 4, 4]} maxBarSize={28} isAnimationActive={false}>
                    {chartData.map((entry) => (
                      <Cell
                        key={entry.day}
                        fill={entry.sleepHours >= 7 ? '#6B9DD4' : '#B7D3EE'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <p className="mt-4 pt-3.5 border-t border-[#EFF2F7] text-[13px] text-[#5A657A] leading-relaxed">
            Consistent sleep windows (even within 30 minutes) help your focus stay steadier on
            lecture days.
          </p>
        </section>

        {/* Digital Habits */}
        <section
          aria-labelledby="digital-habits-title"
          className="rounded-[24px] bg-white border border-[#E9ECF2] p-5 sm:p-6 flex flex-col justify-between space-y-4"
        >
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-[#E9E5FF] text-[#5547B8] flex items-center justify-center shrink-0">
                  <Smartphone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 id="digital-habits-title" className="text-[17px] font-bold text-[#172338]">
                    Digital habits
                  </h2>
                  <p className="text-xs text-[#7B8496]">Daily average breakdown</p>
                </div>
              </div>
              <div className="text-right tabular-nums">
                <p className="text-xl font-extrabold text-[#172338]">
                  {formatMinutesToHours(digitalHabits.totalMinutes)}
                </p>
                <p className="text-xs text-[#7B8496]">total screen time</p>
              </div>
            </div>

            {/* Proportional Breakdown Bar with explicit accessible legend */}
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#5E687B] mb-2 tabular-nums">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#24324A] inline-block" aria-hidden="true" />
                  <span>Study ({studyPct}%)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#8578E8] inline-block" aria-hidden="true" />
                  <span>Recreational ({recPct}%)</span>
                </span>
              </div>
              <div
                className="h-3.5 w-full rounded-full overflow-hidden flex bg-[#EFF2F7]"
                aria-label={`Study screen time ${studyPct}%, Recreational ${recPct}%`}
              >
                <div
                  className="bg-[#24324A] h-full"
                  style={{ width: `${studyPct}%` }}
                />
                <div
                  className="bg-[#8578E8] h-full"
                  style={{ width: `${recPct}%` }}
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5 mt-3.5 tabular-nums">
                <div className="rounded-2xl bg-[#F6F7FB] p-3">
                  <p className="text-[11px] font-semibold text-[#7B8496]">Study</p>
                  <p className="text-[15px] font-bold text-[#172338] mt-0.5">
                    {formatMinutesToHours(digitalHabits.studyMinutes)}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F6F7FB] p-3">
                  <p className="text-[11px] font-semibold text-[#7B8496]">Recreational</p>
                  <p className="text-[15px] font-bold text-[#172338] mt-0.5">
                    {formatMinutesToHours(digitalHabits.recreationalMinutes)}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FBF8F3] p-3">
                  <p className="text-[11px] font-semibold text-[#8F5B3C]">Late-night</p>
                  <p className="text-[15px] font-bold text-[#172338] mt-0.5">
                    {formatMinutesToHours(digitalHabits.lateNightMinutes)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FBF8F3] border border-[#EDE3D5] p-4 space-y-2.5">
            <p className="text-sm font-bold text-[#172338]">
              Your late-night screen use has increased on {digitalHabits.lateNightDaysThisWeek} days
              this week.
            </p>
            <p className="text-[13px] text-[#5A657A]">
              Consider setting a gentle wind-down reminder.
            </p>
            <button
              type="button"
              onClick={onEnableWindDownReminder}
              className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                windDownReminderEnabled
                  ? 'bg-[#DDF5E9] text-[#2D6E52]'
                  : 'bg-[#24324A] hover:bg-[#172338] text-white'
              }`}
            >
              {windDownReminderEnabled ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Wind-down reminder enabled</span>
                </>
              ) : (
                <>
                  <Bell className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Set gentle wind-down reminder</span>
                </>
              )}
            </button>
          </div>
        </section>
      </div>

      {/* Workload Patterns */}
      <section
        aria-labelledby="workload-patterns-title"
        className="rounded-[24px] bg-white border border-[#E9ECF2] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-[#DDF5E9] text-[#2D6E52] flex items-center justify-center shrink-0">
              <CalendarClock className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2 id="workload-patterns-title" className="text-[17px] font-bold text-[#172338]">
                Workload patterns
              </h2>
              <p className="text-xs text-[#7B8496]">Tasks &amp; study intensity across the week</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm tabular-nums">
            <div>
              <span className="text-[#7B8496] text-xs block">Upcoming deadlines</span>
              <span className="font-bold text-[#172338]">{upcomingDeadlinesCount} due</span>
            </div>
            <div>
              <span className="text-[#7B8496] text-xs block">Busiest day</span>
              <span className="font-bold text-[#172338]">Thursday</span>
            </div>
            <div>
              <span className="text-[#7B8496] text-xs block">Completed this week</span>
              <span className="font-bold text-[#4D9B79]">{completedTasksCount} tasks</span>
            </div>
          </div>
        </div>

        <div className="h-[175px] w-full mt-4" aria-label="Weekly workload distribution bar chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EFF2F7" />
              <XAxis
                dataKey="day"
                interval={0}
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#7B8496', fontSize: 12 }}
              />
              <YAxis
                allowDecimals={false}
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
                }}
                formatter={(val) => [`${val} study items`, 'Planned load']}
              />
              <Bar dataKey="tasksCount" radius={[8, 8, 4, 4]} maxBarSize={32} isAnimationActive={false}>
                {chartData.map((entry) => (
                  <Cell
                    key={entry.day}
                    fill={entry.tasksCount >= 5 ? '#8578E8' : '#4D9B79'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Personalized Simulated Insights */}
      <section aria-labelledby="personalized-insights-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="personalized-insights-heading" className="text-[18px] font-bold text-[#172338]">
            Habits worth noticing
          </h2>
          {hasDismissedInsights && (
            <button
              type="button"
              onClick={onRestoreInsights}
              className="min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold text-[#5547B8] hover:bg-[#E9E5FF]/50 inline-flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restore dismissed</span>
            </button>
          )}
        </div>

        {visibleInsights.length === 0 ? (
          <div className="rounded-[22px] bg-white border border-[#E9ECF2] p-6 text-center space-y-2">
            <p className="text-sm font-semibold text-[#253047]">
              You&apos;ve reviewed all current insight cards.
            </p>
            <p className="text-xs text-[#7B8496]">
              New observations will appear here as your week unfolds, or you can restore them anytime.
            </p>
            <button
              type="button"
              onClick={onRestoreInsights}
              className="mt-2 min-h-[44px] px-4 py-2 rounded-xl bg-[#F6F7FB] hover:bg-[#E9ECF2] text-sm font-semibold text-[#24324A] transition-colors"
            >
              Show insights again
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {visibleInsights.map((item) => (
              <article
                key={item.id}
                className="rounded-[22px] bg-white border border-[#E9ECF2] p-5 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#5547B8] capitalize">
                      <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{item.category} pattern</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDismissInsight(item.id)}
                      aria-label={`Dismiss insight: ${item.title}`}
                      className="min-h-[36px] min-w-[36px] -mr-2 -mt-2 rounded-xl text-[#7B8496] hover:text-[#172338] hover:bg-[#F6F7FB] flex items-center justify-center transition-colors shrink-0"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                  <h3 className="text-[15px] font-bold text-[#172338] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-[#5A657A] leading-relaxed">
                    {item.explanation}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#EFF2F7]">
                  <p className="text-xs font-semibold text-[#2D6E52] leading-relaxed">
                    Suggestion: <span className="font-medium text-[#253047]">{item.recommendation}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Subtle always-available campus support note */}
      {!signal.shouldShowSupportEscalation && (
        <div className="rounded-[20px] bg-white border border-[#E9ECF2] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <HeartHandshake className="w-5 h-5 text-[#4D9B79] shrink-0" aria-hidden="true" />
            <p className="text-sm text-[#4A5568]">
              Looking for someone to talk through a busy semester with?
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSupport}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F6F7FB] hover:bg-[#E9ECF2] text-xs font-semibold text-[#24324A] transition-colors whitespace-nowrap"
          >
            Explore campus support
          </button>
        </div>
      )}
    </div>
  );
}
