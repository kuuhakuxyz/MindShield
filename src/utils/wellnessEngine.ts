import {
  CheckInEntry,
  DayKey,
  DigitalHabitsData,
  FocusTask,
  MoodOption,
  PersonalizedNudge,
  PlannerTask,
  RiskLevel,
  SignalFactorBreakdown,
  SleepRangeOption,
  TrackingPreferences,
  WellnessSignalResult,
  WorkloadClusterAlert,
  WorkloadFeelOption,
} from '../types/mindshield';
import { TODAY_ISO, WEEK_DAYS } from '../data/seedData';

const PREVIOUS_WEEK_SCORE = 40;

const MOOD_STRESS_MAP: Record<MoodOption, number> = {
  Great: 12,
  Good: 22,
  Okay: 45,
  Tired: 72,
  Stressed: 94,
};

const SLEEP_STRESS_MAP: Record<SleepRangeOption, number> = {
  'More than 8 hours': 16,
  '7–8 hours': 24,
  '6–7 hours': 46,
  '5–6 hours': 74,
  'Less than 5 hours': 94,
};

const WORKLOAD_STRESS_MAP: Record<WorkloadFeelOption, number> = {
  Light: 16,
  Manageable: 30,
  Busy: 68,
  Overwhelming: 94,
};

export function classifyRiskLevel(score: number): RiskLevel {
  if (score <= 34) return 'low';
  if (score <= 64) return 'moderate';
  return 'elevated';
}

export function getRiskCopy(level: RiskLevel): { label: string; supportingText: string } {
  switch (level) {
    case 'low':
      return {
        label: 'Low risk',
        supportingText: 'Your habits look fairly balanced this week.',
      };
    case 'moderate':
      return {
        label: 'Moderate signal',
        supportingText: 'A few patterns point to a busier stretch worth pacing gently.',
      };
    case 'elevated':
      return {
        label: 'Elevated signal',
        supportingText: 'Your recent patterns suggest heavier demand than usual.',
      };
  }
}

export function formatMinutesToHours(totalMinutes: number): string {
  const safe = Math.max(0, Math.round(totalMinutes));
  const hours = Math.floor(safe / 60);
  const mins = safe % 60;
  if (hours === 0) return `${mins}m`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}m`;
}

export function calculateAverageSleep(sleepHoursList: number[]): number {
  if (sleepHoursList.length === 0) return 0;
  const total = sleepHoursList.reduce((sum, h) => sum + h, 0);
  return Math.round((total / sleepHoursList.length) * 10) / 10;
}

export function mapIsoDateToDayKey(isoDate: string): DayKey {
  const matched = WEEK_DAYS.find((d) => d.isoDate === isoDate);
  if (matched) return matched.key;
  const parsed = new Date(`${isoDate}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return 'Thu';
  const jsDay = parsed.getDay(); // 0=Sun, 1=Mon...
  const order: DayKey[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return order[jsDay] ?? 'Thu';
}

/**
 * Simulated frontend-only wellness indicator calculation (0–100).
 * Conceptual weights:
 * - Sleep patterns: 30%
 * - Late-night screen activity: 20%
 * - Deadline pressure: 30%
 * - Mood & workload check-in: 20%
 *
 * Calibrated so the default seeded student state returns exactly 32 / 100 ("Low risk").
 */
export function calculateWellnessSignal(params: {
  focusTasks: FocusTask[];
  plannerTasks: PlannerTask[];
  checkIns: CheckInEntry[];
  digitalHabits: DigitalHabitsData;
  nudge: PersonalizedNudge;
  tracking: TrackingPreferences;
  recentDailyScores: number[];
}): WellnessSignalResult {
  const { focusTasks, plannerTasks, checkIns, digitalHabits, nudge, tracking, recentDailyScores } =
    params;

  const latestCheckIn = checkIns[0];
  const isTodayCheckIn = latestCheckIn?.dateLabel === 'Today';

  // 1. Sleep factor (30% weight)
  let sleepFactor = 26; // Seed baseline: ~7h 20m near routine
  if (latestCheckIn) {
    sleepFactor = isTodayCheckIn
      ? SLEEP_STRESS_MAP[latestCheckIn.sleep]
      : Math.round((26 + SLEEP_STRESS_MAP[latestCheckIn.sleep]) / 2);
  }

  // 2. Late-night screen factor (20% weight)
  let screenFactor = Math.min(
    100,
    Math.round((digitalHabits.lateNightMinutes / 90) * 68 + digitalHabits.lateNightDaysThisWeek * 4)
  );
  if (nudge.status === 'accepted') {
    screenFactor = Math.max(12, screenFactor - 14);
  }
  // If user just reported stressed/poor sleep, simulate elevated late-night study strain slightly
  if (isTodayCheckIn && latestCheckIn.mood === 'Stressed' && latestCheckIn.workload === 'Overwhelming') {
    screenFactor = Math.min(92, screenFactor + 24);
  }

  // 3. Deadline pressure factor (30% weight)
  const pendingPlanner = plannerTasks.filter((t) => !t.completed);
  const highPriorityPending = pendingPlanner.filter((t) => t.priority === 'high').length;
  const pendingFocus = focusTasks.filter((t) => !t.completed).length;
  const completedFocus = focusTasks.filter((t) => t.completed).length;

  // Baseline seed: 4 pending planner (2 high), 2 pending focus, 1 completed focus => 32
  let deadlineFactor =
    8 +
    pendingPlanner.length * 4 +
    highPriorityPending * 3 +
    pendingFocus * 3 -
    completedFocus * 4;

  if (isTodayCheckIn && latestCheckIn) {
    const perceivedWorkload = WORKLOAD_STRESS_MAP[latestCheckIn.workload];
    deadlineFactor = Math.round(deadlineFactor * 0.45 + perceivedWorkload * 0.55);
  }
  deadlineFactor = Math.max(8, Math.min(100, deadlineFactor));

  // 4. Mood & check-in factor (20% weight)
  let checkInFactor = 26;
  if (latestCheckIn) {
    const moodVal = MOOD_STRESS_MAP[latestCheckIn.mood];
    const workVal = WORKLOAD_STRESS_MAP[latestCheckIn.workload];
    checkInFactor = Math.round(moodVal * 0.65 + workVal * 0.35);
  }

  const rawFactors: Array<{
    id: SignalFactorBreakdown['id'];
    label: string;
    weight: number;
    factorScore: number;
    summary: string;
    enabled: boolean;
  }> = [
    {
      id: 'sleep',
      label: 'Sleep patterns',
      weight: 30,
      factorScore: sleepFactor,
      summary: latestCheckIn
        ? `Recent rest: ${latestCheckIn.sleep}`
        : 'Averaging 7h 20m near your routine',
      enabled: !tracking.trackingPaused && tracking.sleepTracking,
    },
    {
      id: 'screen',
      label: 'Late-night screen activity',
      weight: 20,
      factorScore: screenFactor,
      summary:
        nudge.status === 'accepted'
          ? 'Wind-down goal active for tonight'
          : `${digitalHabits.lateNightMinutes}m late-night average this week`,
      enabled: !tracking.trackingPaused && tracking.screenTimeMonitoring,
    },
    {
      id: 'deadlines',
      label: 'Deadline pressure',
      weight: 30,
      factorScore: deadlineFactor,
      summary: `${pendingPlanner.length} upcoming deadline${pendingPlanner.length === 1 ? '' : 's'} · ${pendingFocus} focus item${pendingFocus === 1 ? '' : 's'} left`,
      enabled: !tracking.trackingPaused && tracking.deadlineAnalysis,
    },
    {
      id: 'checkin',
      label: 'Mood & workload check-in',
      weight: 20,
      factorScore: checkInFactor,
      summary: latestCheckIn
        ? `Latest check-in: ${latestCheckIn.mood} · ${latestCheckIn.workload}`
        : 'No check-in logged yet',
      enabled: true, // Always reflects voluntary self check-ins
    },
  ];

  const activeWeightSum = rawFactors.reduce((sum, f) => sum + (f.enabled ? f.weight : 0), 0);

  let score = 32;
  const factors: SignalFactorBreakdown[] = rawFactors.map((f) => {
    const effectiveWeight = activeWeightSum > 0 && f.enabled ? f.weight / activeWeightSum : 0;
    const weightedContribution = Math.round(f.factorScore * effectiveWeight);
    return {
      id: f.id,
      label: f.label,
      weightPercent: f.weight,
      factorScore: f.factorScore,
      weightedContribution,
      summary: f.enabled ? f.summary : 'Paused in tracking preferences',
      enabled: f.enabled,
    };
  });

  if (activeWeightSum > 0) {
    const exactWeighted = rawFactors.reduce(
      (sum, f) => sum + (f.enabled ? (f.factorScore * f.weight) / activeWeightSum : 0),
      0
    );
    score = Math.max(0, Math.min(100, Math.round(exactWeighted)));
  }

  const level = classifyRiskLevel(score);
  const copy = getRiskCopy(level);
  const deltaFromLastWeek = score - PREVIOUS_WEEK_SCORE;

  // Count recent elevated streak including today's score
  const trailingElevated = recentDailyScores.slice(-2).filter((s) => s >= 65).length;
  const elevatedStreakDays = level === 'elevated' ? trailingElevated + 1 : 0;
  const shouldShowSupportEscalation = level === 'elevated' || elevatedStreakDays >= 2;

  return {
    score,
    previousWeekScore: PREVIOUS_WEEK_SCORE,
    deltaFromLastWeek,
    level,
    statusLabel: copy.label,
    supportingText: copy.supportingText,
    factors,
    elevatedStreakDays,
    shouldShowSupportEscalation,
  };
}

/**
 * Analyzes planner deadlines to surface a non-alarming workload cluster insight.
 */
export function analyzeWorkloadClusters(plannerTasks: PlannerTask[]): WorkloadClusterAlert | null {
  const pending = plannerTasks.filter((t) => !t.completed);
  if (pending.length < 2) return null;

  const dayOrder = WEEK_DAYS.map((d) => d.key);
  const countsByDay: Record<DayKey, number> = {
    Mon: 0,
    Tue: 0,
    Wed: 0,
    Thu: 0,
    Fri: 0,
    Sat: 0,
    Sun: 0,
  };

  for (const task of pending) {
    countsByDay[task.dueDay] = (countsByDay[task.dueDay] ?? 0) + 1;
  }

  // First check same-day clusters (>= 2 tasks on a single day)
  let busiestDay: DayKey | null = null;
  let busiestCount = 0;
  for (const key of dayOrder) {
    if (countsByDay[key] >= 2 && countsByDay[key] > busiestCount) {
      busiestDay = key;
      busiestCount = countsByDay[key];
    }
  }

  if (busiestDay) {
    const dayMeta = WEEK_DAYS.find((d) => d.key === busiestDay)!;
    return {
      hasCluster: true,
      busyDay: busiestDay,
      busyDayFull: dayMeta.full,
      taskCount: busiestCount,
      headline: `${dayMeta.full} looks a little busy. You have ${busiestCount} deadlines close together.`,
      detail: 'Spreading a short study block earlier in the week can keep that day lighter.',
    };
  }

  // Next check adjacent back-to-back deadlines (e.g. Thu + Fri = 2 close together)
  for (let i = 0; i < dayOrder.length - 1; i++) {
    const dayA = dayOrder[i];
    const dayB = dayOrder[i + 1];
    const combined = countsByDay[dayA] + countsByDay[dayB];
    if (countsByDay[dayA] >= 1 && countsByDay[dayB] >= 1 && combined >= 2) {
      const dayMeta = WEEK_DAYS.find((d) => d.key === dayA)!;
      return {
        hasCluster: true,
        busyDay: dayA,
        busyDayFull: dayMeta.full,
        taskCount: combined,
        headline: `${dayMeta.full} looks a little busy. You have ${combined} deadlines close together.`,
        detail: `Deadlines on ${dayMeta.full} and ${WEEK_DAYS[i + 1].full} sit back-to-back.`,
      };
    }
  }

  return null;
}

export interface TaskFormInput {
  title: string;
  subject: string;
  dueDate: string;
  dueTime: string;
  priority: string;
}

export interface TaskValidationResult {
  valid: boolean;
  errors: {
    title?: string;
    subject?: string;
    dueDate?: string;
  };
}

export function validatePlannerTaskInput(
  input: TaskFormInput,
  todayIso: string = TODAY_ISO
): TaskValidationResult {
  const errors: TaskValidationResult['errors'] = {};

  if (!input.title.trim()) {
    errors.title = 'Add a task name to continue.';
  } else if (input.title.trim().length < 2) {
    errors.title = 'Use at least 2 characters for the task name.';
  }

  if (!input.subject.trim()) {
    errors.subject = 'Add a subject or course name so it stays organized.';
  }

  if (!input.dueDate) {
    errors.dueDate = 'Choose a due date to place this task in your week.';
  } else if (input.dueDate < todayIso) {
    errors.dueDate = "Choose a date that hasn't passed.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateCheckInInput(input: {
  mood: MoodOption | null;
  sleep: SleepRangeOption | null;
  workload: WorkloadFeelOption | null;
}): { valid: boolean; message?: string } {
  if (!input.mood) {
    return {
      valid: false,
      message: "Select how you're feeling today so we can save your check-in.",
    };
  }
  if (!input.sleep) {
    return {
      valid: false,
      message: 'Choose your sleep range from last night to continue.',
    };
  }
  if (!input.workload) {
    return {
      valid: false,
      message: 'Select how your workload feels today to save your check-in.',
    };
  }
  return { valid: true };
}
