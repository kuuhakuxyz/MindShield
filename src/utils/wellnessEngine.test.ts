import test from 'node:test';
import assert from 'node:assert/strict';
import { createSeedState } from '../data/seedData';
import {
  analyzeWorkloadClusters,
  calculateAverageSleep,
  calculateWellnessSignal,
  classifyRiskLevel,
  formatMinutesToHours,
  validateCheckInInput,
  validatePlannerTaskInput,
} from './wellnessEngine';

test('seed state produces baseline wellness signal of 32 (Low risk)', () => {
  const seed = createSeedState();
  const result = calculateWellnessSignal({
    focusTasks: seed.focusTasks,
    plannerTasks: seed.plannerTasks,
    checkIns: seed.checkIns,
    digitalHabits: seed.digitalHabits,
    nudge: seed.nudge,
    tracking: seed.tracking,
    recentDailyScores: seed.weeklyTrend.map((d) => d.riskScore),
  });

  assert.equal(result.score, 32);
  assert.equal(result.level, 'low');
  assert.equal(result.statusLabel, 'Low risk');
  assert.equal(result.deltaFromLastWeek, -8);
  assert.equal(result.shouldShowSupportEscalation, false);
});

test('risk level classification respects 0-34 low, 35-64 moderate, 65-100 elevated', () => {
  assert.equal(classifyRiskLevel(0), 'low');
  assert.equal(classifyRiskLevel(34), 'low');
  assert.equal(classifyRiskLevel(35), 'moderate');
  assert.equal(classifyRiskLevel(64), 'moderate');
  assert.equal(classifyRiskLevel(65), 'elevated');
  assert.equal(classifyRiskLevel(100), 'elevated');
});

test('stressed and overwhelming check-in elevates signal and enables support escalation', () => {
  const seed = createSeedState();
  const elevatedCheckIns = [
    {
      id: 'ci-new',
      dateLabel: 'Today',
      timestamp: '2026-11-30T10:00:00Z',
      mood: 'Stressed' as const,
      sleep: 'Less than 5 hours' as const,
      workload: 'Overwhelming' as const,
      note: 'Too many assignments due at once',
    },
    ...seed.checkIns,
  ];

  const result = calculateWellnessSignal({
    focusTasks: seed.focusTasks,
    plannerTasks: seed.plannerTasks,
    checkIns: elevatedCheckIns,
    digitalHabits: seed.digitalHabits,
    nudge: seed.nudge,
    tracking: seed.tracking,
    recentDailyScores: seed.weeklyTrend.map((d) => d.riskScore),
  });

  assert.ok(result.score >= 65, `Expected score >= 65, got ${result.score}`);
  assert.equal(result.level, 'elevated');
  assert.equal(result.shouldShowSupportEscalation, true);
});

test('accepting wind-down nudge lowers screen factor and overall signal', () => {
  const seed = createSeedState();
  const before = calculateWellnessSignal({
    focusTasks: seed.focusTasks,
    plannerTasks: seed.plannerTasks,
    checkIns: seed.checkIns,
    digitalHabits: seed.digitalHabits,
    nudge: seed.nudge,
    tracking: seed.tracking,
    recentDailyScores: seed.weeklyTrend.map((d) => d.riskScore),
  });

  const after = calculateWellnessSignal({
    focusTasks: seed.focusTasks,
    plannerTasks: seed.plannerTasks,
    checkIns: seed.checkIns,
    digitalHabits: seed.digitalHabits,
    nudge: { ...seed.nudge, status: 'accepted' },
    tracking: seed.tracking,
    recentDailyScores: seed.weeklyTrend.map((d) => d.riskScore),
  });

  assert.ok(after.score <= before.score, 'Accepted wind-down nudge should not raise risk');
  assert.ok(
    after.factors.find((f) => f.id === 'screen')!.factorScore <
      before.factors.find((f) => f.id === 'screen')!.factorScore
  );
});

test('workload cluster analyzer detects Thursday busy cluster on seed deadlines', () => {
  const seed = createSeedState();
  const cluster = analyzeWorkloadClusters(seed.plannerTasks);
  assert.ok(cluster !== null);
  assert.equal(cluster.busyDay, 'Thu');
  assert.equal(cluster.taskCount, 2);
  assert.match(cluster.headline, /Thursday looks a little busy/i);
});

test('task validation rejects empty title and past date with friendly messages', () => {
  const emptyResult = validatePlannerTaskInput(
    {
      title: '   ',
      subject: 'Algorithms',
      dueDate: '2026-12-03',
      dueTime: '5:00 PM',
      priority: 'medium',
    },
    '2026-11-30'
  );
  assert.equal(emptyResult.valid, false);
  assert.equal(emptyResult.errors.title, 'Add a task name to continue.');

  const pastDateResult = validatePlannerTaskInput(
    {
      title: 'Lab report',
      subject: 'Physics',
      dueDate: '2026-11-28',
      dueTime: '5:00 PM',
      priority: 'high',
    },
    '2026-11-30'
  );
  assert.equal(pastDateResult.valid, false);
  assert.equal(pastDateResult.errors.dueDate, "Choose a date that hasn't passed.");

  const okResult = validatePlannerTaskInput(
    {
      title: 'Lab report',
      subject: 'Physics',
      dueDate: '2026-12-02',
      dueTime: '5:00 PM',
      priority: 'high',
    },
    '2026-11-30'
  );
  assert.equal(okResult.valid, true);
});

test('check-in validation requires mood, sleep, and workload', () => {
  assert.equal(
    validateCheckInInput({ mood: null, sleep: '7–8 hours', workload: 'Manageable' }).valid,
    false
  );
  assert.equal(
    validateCheckInInput({ mood: 'Good', sleep: '7–8 hours', workload: 'Manageable' }).valid,
    true
  );
});

test('formatting helpers compute hours and average sleep accurately', () => {
  assert.equal(formatMinutesToHours(348), '5h 48m');
  assert.equal(formatMinutesToHours(120), '2h');
  assert.equal(formatMinutesToHours(48), '48m');
  assert.equal(calculateAverageSleep([6.2, 7.0, 5.8, 6.5, 7.8, 8.0, 7.3]), 6.9);
});
