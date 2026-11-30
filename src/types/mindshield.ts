export type TabId = 'home' | 'insights' | 'planner' | 'checkin' | 'profile';

export type AppFlowScreen =
  | 'splash'
  | 'onboarding'
  | 'welcome'
  | 'login'
  | 'signup'
  | 'forgot-password'
  | 'app';

export interface UserAccount {
  name: string;
  firstName: string;
  initials: string;
  email: string;
  semester: string;
  program: string;
  isDemo: boolean;
  provider?: 'email' | 'google' | 'demo';
}

export type RiskLevel = 'low' | 'moderate' | 'elevated';

export type TaskPriority = 'high' | 'medium' | 'low';

export type DayKey = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export type MoodOption = 'Great' | 'Good' | 'Okay' | 'Tired' | 'Stressed';

export type SleepRangeOption =
  | 'Less than 5 hours'
  | '5–6 hours'
  | '6–7 hours'
  | '7–8 hours'
  | 'More than 8 hours';

export type WorkloadFeelOption = 'Light' | 'Manageable' | 'Busy' | 'Overwhelming';

export interface FocusTask {
  id: string;
  subject: string;
  title: string;
  completed: boolean;
}

export interface PlannerTask {
  id: string;
  subject: string;
  title: string;
  dueDate: string; // YYYY-MM-DD
  dueDay: DayKey;
  dueTime: string;
  priority: TaskPriority;
  completed: boolean;
  notes?: string;
}

export interface CheckInEntry {
  id: string;
  dateLabel: string;
  timestamp: string;
  mood: MoodOption;
  sleep: SleepRangeOption;
  workload: WorkloadFeelOption;
  note?: string;
}

export interface DailyTrendPoint {
  day: DayKey;
  fullDay: string;
  riskScore: number;
  sleepHours: number;
  tasksCount: number;
  note: string;
}

export interface DigitalHabitsData {
  totalMinutes: number;
  studyMinutes: number;
  recreationalMinutes: number;
  lateNightMinutes: number;
  lateNightDaysThisWeek: number;
}

export interface InsightItem {
  id: string;
  category: 'sleep' | 'screen' | 'workload';
  title: string;
  explanation: string;
  recommendation: string;
  dismissed: boolean;
}

export interface PersonalizedNudge {
  id: string;
  observation: string;
  suggestion: string;
  status: 'active' | 'accepted' | 'dismissed';
}

export interface TrackingPreferences {
  screenTimeMonitoring: boolean;
  sleepTracking: boolean;
  deadlineAnalysis: boolean;
  personalizedNudges: boolean;
  trackingPaused: boolean;
}

export interface NotificationPreferences {
  dailyCheckInReminders: boolean;
  windDownReminders: boolean;
  deadlineReminders: boolean;
  wellnessNudges: boolean;
}

export interface SignalFactorBreakdown {
  id: 'sleep' | 'screen' | 'deadlines' | 'checkin';
  label: string;
  weightPercent: number;
  factorScore: number; // 0-100 raw stress factor
  weightedContribution: number;
  summary: string;
  enabled: boolean;
}

export interface WellnessSignalResult {
  score: number;
  previousWeekScore: number;
  deltaFromLastWeek: number;
  level: RiskLevel;
  statusLabel: string;
  supportingText: string;
  factors: SignalFactorBreakdown[];
  elevatedStreakDays: number;
  shouldShowSupportEscalation: boolean;
}

export interface WorkloadClusterAlert {
  hasCluster: boolean;
  busyDay: DayKey;
  busyDayFull: string;
  taskCount: number;
  headline: string;
  detail: string;
}

export interface MindShieldState {
  focusTasks: FocusTask[];
  plannerTasks: PlannerTask[];
  checkIns: CheckInEntry[];
  weeklyTrend: DailyTrendPoint[];
  digitalHabits: DigitalHabitsData;
  insights: InsightItem[];
  nudge: PersonalizedNudge;
  tracking: TrackingPreferences;
  notifications: NotificationPreferences;
  lastKnownScore: number;
  scoreDeltaNotice: { delta: number; reason: string } | null;
}

export interface ToastMessage {
  id: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}
