import { DayKey, MindShieldState } from '../types/mindshield';

export const WEEK_DAYS: { key: DayKey; full: string; dateNum: number; isoDate: string }[] = [
  { key: 'Mon', full: 'Monday', dateNum: 30, isoDate: '2026-11-30' },
  { key: 'Tue', full: 'Tuesday', dateNum: 1, isoDate: '2026-12-01' },
  { key: 'Wed', full: 'Wednesday', dateNum: 2, isoDate: '2026-12-02' },
  { key: 'Thu', full: 'Thursday', dateNum: 3, isoDate: '2026-12-03' },
  { key: 'Fri', full: 'Friday', dateNum: 4, isoDate: '2026-12-04' },
  { key: 'Sat', full: 'Saturday', dateNum: 5, isoDate: '2026-12-05' },
  { key: 'Sun', full: 'Sunday', dateNum: 6, isoDate: '2026-12-06' },
];

export const TODAY_ISO = '2026-11-30';
export const TODAY_DAY_KEY: DayKey = 'Mon';

export const STUDENT_PROFILE = {
  name: 'Alex Morgan',
  firstName: 'Alex',
  initials: 'AM',
  email: 'alex@student.edu',
  semester: 'Semester 2 · 2026',
  program: 'B.Sc. Computer Science',
};

export function createSeedState(): MindShieldState {
  return {
    focusTasks: [
      {
        id: 'focus-1',
        subject: 'Database Systems',
        title: 'Review lecture notes',
        completed: false,
      },
      {
        id: 'focus-2',
        subject: 'Human Computer Interaction',
        title: 'Finish wireframes',
        completed: false,
      },
      {
        id: 'focus-3',
        subject: 'Mathematics',
        title: 'Practice exercises',
        completed: true,
      },
    ],
    plannerTasks: [
      {
        id: 'plan-1',
        subject: 'Database Systems',
        title: 'Assignment 2',
        dueDate: '2026-12-01',
        dueDay: 'Tue',
        dueTime: '11:59 PM',
        priority: 'high',
        completed: false,
        notes: 'Complete ER diagram normalization and SQL query set.',
      },
      {
        id: 'plan-2',
        subject: 'Human Computer Interaction',
        title: 'Prototype submission',
        dueDate: '2026-12-03',
        dueDay: 'Thu',
        dueTime: '5:00 PM',
        priority: 'medium',
        completed: false,
        notes: 'Export interactive flows and usability notes.',
      },
      {
        id: 'plan-3',
        subject: 'Mathematics',
        title: 'Quiz preparation',
        dueDate: '2026-12-04',
        dueDay: 'Fri',
        dueTime: '2:00 PM',
        priority: 'medium',
        completed: false,
        notes: 'Focus on eigenvalues and linear transformations.',
      },
      {
        id: 'plan-4',
        subject: 'Software Engineering',
        title: 'Group report',
        dueDate: '2026-12-06',
        dueDay: 'Sun',
        dueTime: '11:59 PM',
        priority: 'high',
        completed: false,
        notes: 'Combine sprint retrospective and test coverage summary.',
      },
    ],
    checkIns: [
      {
        id: 'ci-seed-1',
        dateLabel: 'Yesterday',
        timestamp: '2026-11-29T20:15:00Z',
        mood: 'Good',
        sleep: '7–8 hours',
        workload: 'Manageable',
        note: 'Felt much calmer after wrapping up early on Sunday afternoon.',
      },
      {
        id: 'ci-seed-2',
        dateLabel: 'Saturday',
        timestamp: '2026-11-28T19:40:00Z',
        mood: 'Good',
        sleep: 'More than 8 hours',
        workload: 'Light',
        note: 'Caught up on rest and went for a walk.',
      },
      {
        id: 'ci-seed-3',
        dateLabel: 'Thursday',
        timestamp: '2026-11-26T22:10:00Z',
        mood: 'Tired',
        sleep: '6–7 hours',
        workload: 'Busy',
        note: 'Two lab deadlines lined up close together.',
      },
    ],
    weeklyTrend: [
      {
        day: 'Mon',
        fullDay: 'Monday',
        riskScore: 42,
        sleepHours: 6.2,
        tasksCount: 3,
        note: 'Slightly shorter sleep starting the week.',
      },
      {
        day: 'Tue',
        fullDay: 'Tuesday',
        riskScore: 38,
        sleepHours: 7.0,
        tasksCount: 4,
        note: 'Steady study pace with an earlier evening finish.',
      },
      {
        day: 'Wed',
        fullDay: 'Wednesday',
        riskScore: 46,
        sleepHours: 5.8,
        tasksCount: 3,
        note: 'Late-night screen use picked up before Thursday.',
      },
      {
        day: 'Thu',
        fullDay: 'Thursday',
        riskScore: 55,
        sleepHours: 6.5,
        tasksCount: 5,
        note: 'Busiest study day with back-to-back tasks.',
      },
      {
        day: 'Fri',
        fullDay: 'Friday',
        riskScore: 48,
        sleepHours: 7.8,
        tasksCount: 4,
        note: 'Stronger sleep recovery helped ease end-of-week load.',
      },
      {
        day: 'Sat',
        fullDay: 'Saturday',
        riskScore: 36,
        sleepHours: 8.0,
        tasksCount: 2,
        note: 'Balanced weekend rest and lighter screen time.',
      },
      {
        day: 'Sun',
        fullDay: 'Sunday',
        riskScore: 32,
        sleepHours: 7.3,
        tasksCount: 2,
        note: 'Consistent rest kept your weekly signal calm.',
      },
    ],
    digitalHabits: {
      totalMinutes: 348, // 5h 48m
      studyMinutes: 228, // 3h 48m
      recreationalMinutes: 120, // 2h
      lateNightMinutes: 48, // 48m
      lateNightDaysThisWeek: 3,
    },
    insights: [
      {
        id: 'ins-1',
        category: 'sleep',
        title: 'Your sleep was more consistent this week.',
        explanation:
          'You averaged close to 7 hours across the past 7 nights, with stronger rest over the weekend.',
        recommendation:
          'Keeping a similar bedtime window on weeknights helps your energy stay steady before lectures.',
        dismissed: false,
      },
      {
        id: 'ins-2',
        category: 'screen',
        title: 'Late-night screen use increased before two deadlines.',
        explanation:
          'Screen activity after 10:30 PM rose on 3 evenings, mostly on nights right before assignment submissions.',
        recommendation:
          'Try setting a gentle 20-minute wind-down reminder so late study sessions wrap up a little earlier.',
        dismissed: false,
      },
      {
        id: 'ins-3',
        category: 'workload',
        title: 'You tend to complete more tasks when your workload is spread across the week.',
        explanation:
          'Days with 2 to 3 planned tasks showed higher completion than days with 4 or more clustered items.',
        recommendation:
          'Starting one Thursday or Friday task a day early can smooth out mid-week pressure.',
        dismissed: false,
      },
    ],
    nudge: {
      id: 'nudge-winddown',
      observation: 'Your screen time was a little higher last night.',
      suggestion: 'Try a 20-minute screen-free wind-down before bed tonight.',
      status: 'active',
    },
    tracking: {
      screenTimeMonitoring: true,
      sleepTracking: true,
      deadlineAnalysis: true,
      personalizedNudges: true,
      trackingPaused: false,
    },
    notifications: {
      dailyCheckInReminders: true,
      windDownReminders: false,
      deadlineReminders: true,
      wellnessNudges: true,
    },
    lastKnownScore: 32,
    scoreDeltaNotice: null,
  };
}
