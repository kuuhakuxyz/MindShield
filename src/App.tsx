import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AppFlowScreen,
  MindShieldState,
  MoodOption,
  NotificationPreferences,
  PlannerTask,
  SleepRangeOption,
  TabId,
  ToastMessage,
  TrackingPreferences,
  UserAccount,
  WorkloadFeelOption,
} from './types/mindshield';
import { createSeedState, STUDENT_PROFILE } from './data/seedData';
import {
  analyzeWorkloadClusters,
  calculateWellnessSignal,
} from './utils/wellnessEngine';
import { buildHashForRoute, parseHashRoute } from './utils/hashRouter';
import { NavigationShell } from './components/layout/NavigationShell';
import { HomeScreen } from './components/screens/HomeScreen';
import { InsightsScreen } from './components/screens/InsightsScreen';
import { PlannerScreen } from './components/screens/PlannerScreen';
import { CheckInScreen } from './components/screens/CheckInScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { HowItWorksModal } from './components/modals/HowItWorksModal';
import { SupportResourcesModal } from './components/modals/SupportResourcesModal';
import { PrivacyModal } from './components/modals/PrivacyModal';
import { Toast } from './components/ui/Toast';
import { SplashScreen } from './components/auth/SplashScreen';
import { OnboardingScreen } from './components/auth/OnboardingScreen';
import { WelcomeScreen } from './components/auth/WelcomeScreen';
import { SignUpScreen } from './components/auth/SignUpScreen';
import { LoginScreen } from './components/auth/LoginScreen';
import { ForgotPasswordScreen } from './components/auth/ForgotPasswordScreen';

const STORAGE_KEY = 'mindshield_alpha_state_v1';
const AUTH_STORAGE_KEY = 'mindshield_auth_session_v1';

interface AuthSessionState {
  hasCompletedOnboarding: boolean;
  user: UserAccount | null;
}

const DEMO_USER: UserAccount = {
  name: STUDENT_PROFILE.name,
  firstName: STUDENT_PROFILE.firstName,
  initials: STUDENT_PROFILE.initials,
  email: STUDENT_PROFILE.email,
  semester: STUDENT_PROFILE.semester,
  program: STUDENT_PROFILE.program,
  isDemo: true,
  provider: 'demo',
};

function hasAutostartQuery(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') === '1';
  } catch {
    return false;
  }
}

function loadInitialAuthSession(): AuthSessionState {
  if (hasAutostartQuery()) {
    return {
      hasCompletedOnboarding: true,
      user: DEMO_USER,
    };
  }
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) {
      return { hasCompletedOnboarding: false, user: null };
    }
    const parsed = JSON.parse(raw) as Partial<AuthSessionState>;
    return {
      hasCompletedOnboarding: Boolean(parsed.hasCompletedOnboarding),
      user: parsed.user ?? null,
    };
  } catch {
    return { hasCompletedOnboarding: false, user: null };
  }
}

function loadInitialState(): MindShieldState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedState();
    const parsed = JSON.parse(raw) as Partial<MindShieldState>;
    const seed = createSeedState();
    return {
      ...seed,
      ...parsed,
      tracking: { ...seed.tracking, ...(parsed.tracking ?? {}) },
      notifications: { ...seed.notifications, ...(parsed.notifications ?? {}) },
      nudge: { ...seed.nudge, ...(parsed.nudge ?? {}) },
      digitalHabits: { ...seed.digitalHabits, ...(parsed.digitalHabits ?? {}) },
    };
  } catch {
    return createSeedState();
  }
}

export default function App() {
  const [authSession, setAuthSession] = useState<AuthSessionState>(() =>
    loadInitialAuthSession()
  );
  const [flowScreen, setFlowScreen] = useState<AppFlowScreen>(() => {
    if (hasAutostartQuery()) return 'app';
    if (typeof window !== 'undefined') {
      const matched = parseHashRoute(window.location.hash);
      if (matched) return matched.flowScreen;
    }
    return 'splash';
  });
  const [forgotPrefillEmail, setForgotPrefillEmail] = useState('');

  const [state, setState] = useState<MindShieldState>(() => loadInitialState());
  const [activeTab, setActiveTab] = useState<TabId>(() => {
    if (typeof window !== 'undefined') {
      const matched = parseHashRoute(window.location.hash);
      if (matched?.activeTab) return matched.activeTab;
    }
    return 'home';
  });
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Modals
  const [helpModalState, setHelpModalState] = useState<{
    open: boolean;
    section: 'calculation' | 'guide';
  }>({ open: false, section: 'calculation' });
  const [supportModalOpen, setSupportModalOpen] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  // Synchronize current screen/tab to URL hash for GitHub Pages refresh & browser back/forward
  useEffect(() => {
    if (typeof window === 'undefined' || flowScreen === 'splash') return;
    const targetHash = buildHashForRoute(flowScreen, activeTab);
    if (targetHash && window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  }, [flowScreen, activeTab]);

  // Listen to browser Back/Forward hash navigation
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleHashChange = () => {
      const matched = parseHashRoute(window.location.hash);
      if (matched) {
        setFlowScreen(matched.flowScreen);
        if (matched.activeTab) {
          setActiveTab(matched.activeTab);
        }
      } else {
        setFlowScreen(authSession.user ? 'app' : 'welcome');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [authSession.user]);

  // Persist auth session to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authSession));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [authSession]);

  // Persist to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [state]);

  const showToast = useCallback(
    (message: string, actionLabel?: string, onAction?: () => void) => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({
        id: String(Date.now()),
        message,
        actionLabel,
        onAction,
      });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 4800);
    },
    []
  );

  // Compute simulated wellness signal
  const signal = useMemo(
    () =>
      calculateWellnessSignal({
        focusTasks: state.focusTasks,
        plannerTasks: state.plannerTasks,
        checkIns: state.checkIns,
        digitalHabits: state.digitalHabits,
        nudge: state.nudge,
        tracking: state.tracking,
        recentDailyScores: state.weeklyTrend.map((d) => d.riskScore),
      }),
    [
      state.focusTasks,
      state.plannerTasks,
      state.checkIns,
      state.digitalHabits,
      state.nudge,
      state.tracking,
      state.weeklyTrend,
    ]
  );

  const clusterAlert = useMemo(
    () => analyzeWorkloadClusters(state.plannerTasks),
    [state.plannerTasks]
  );

  const handleSelectTab = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper to record score delta when user actions meaningfully shift the indicator
  const applyStateWithSignalDelta = (
    updater: (prev: MindShieldState) => MindShieldState,
    reason: string
  ) => {
    setState((prev) => {
      const beforeSignal = calculateWellnessSignal({
        focusTasks: prev.focusTasks,
        plannerTasks: prev.plannerTasks,
        checkIns: prev.checkIns,
        digitalHabits: prev.digitalHabits,
        nudge: prev.nudge,
        tracking: prev.tracking,
        recentDailyScores: prev.weeklyTrend.map((d) => d.riskScore),
      });
      const next = updater(prev);
      const afterSignal = calculateWellnessSignal({
        focusTasks: next.focusTasks,
        plannerTasks: next.plannerTasks,
        checkIns: next.checkIns,
        digitalHabits: next.digitalHabits,
        nudge: next.nudge,
        tracking: next.tracking,
        recentDailyScores: next.weeklyTrend.map((d) => d.riskScore),
      });
      const delta = afterSignal.score - beforeSignal.score;
      return {
        ...next,
        lastKnownScore: afterSignal.score,
        scoreDeltaNotice: delta !== 0 ? { delta, reason } : prev.scoreDeltaNotice,
      };
    });
  };

  // Focus task toggle with Undo
  const handleToggleFocusTask = (id: string) => {
    const target = state.focusTasks.find((t) => t.id === id);
    if (!target) return;
    const nextCompleted = !target.completed;

    applyStateWithSignalDelta(
      (prev) => ({
        ...prev,
        focusTasks: prev.focusTasks.map((t) =>
          t.id === id ? { ...t, completed: nextCompleted } : t
        ),
      }),
      nextCompleted ? 'focus task completed' : 'focus task reopened'
    );

    showToast(
      nextCompleted ? `Completed "${target.title}".` : `Reopened "${target.title}".`,
      'Undo',
      () => {
        setState((prev) => ({
          ...prev,
          focusTasks: prev.focusTasks.map((t) =>
            t.id === id ? { ...t, completed: !nextCompleted } : t
          ),
        }));
      }
    );
  };

  // Nudge handlers
  const handleAcceptNudge = () => {
    applyStateWithSignalDelta(
      (prev) => ({
        ...prev,
        nudge: { ...prev.nudge, status: 'accepted' },
        notifications: { ...prev.notifications, windDownReminders: true },
      }),
      'wind-down goal accepted'
    );
    showToast('20-minute wind-down planned for tonight.');
  };

  const handleDismissNudge = () => {
    setState((prev) => ({
      ...prev,
      nudge: { ...prev.nudge, status: 'dismissed' },
    }));
    showToast('Suggestion dismissed.', 'Undo', () => {
      setState((prev) => ({
        ...prev,
        nudge: { ...prev.nudge, status: 'active' },
      }));
    });
  };

  const handleResetNudge = () => {
    applyStateWithSignalDelta(
      (prev) => ({
        ...prev,
        nudge: { ...prev.nudge, status: 'active' },
      }),
      'wind-down goal updated'
    );
  };

  // Planner handlers
  const handleAddPlannerTask = (newTask: Omit<PlannerTask, 'id' | 'completed'>) => {
    const created: PlannerTask = {
      ...newTask,
      id: `plan-${Date.now()}`,
      completed: false,
    };
    applyStateWithSignalDelta(
      (prev) => ({
        ...prev,
        plannerTasks: [...prev.plannerTasks, created],
      }),
      `added "${created.title}"`
    );
    showToast(`Added "${created.title}" to your planner.`);
  };

  const handleUpdatePlannerTask = (updated: PlannerTask) => {
    applyStateWithSignalDelta(
      (prev) => ({
        ...prev,
        plannerTasks: prev.plannerTasks.map((t) => (t.id === updated.id ? updated : t)),
      }),
      `updated "${updated.title}"`
    );
    showToast(`Saved changes to "${updated.title}".`);
  };

  const handleTogglePlannerTask = (id: string) => {
    const target = state.plannerTasks.find((t) => t.id === id);
    if (!target) return;
    const nextCompleted = !target.completed;

    applyStateWithSignalDelta(
      (prev) => ({
        ...prev,
        plannerTasks: prev.plannerTasks.map((t) =>
          t.id === id ? { ...t, completed: nextCompleted } : t
        ),
      }),
      nextCompleted ? 'deadline completed' : 'deadline reopened'
    );

    showToast(
      nextCompleted ? `Marked "${target.title}" complete.` : `Reopened "${target.title}".`,
      'Undo',
      () => {
        setState((prev) => ({
          ...prev,
          plannerTasks: prev.plannerTasks.map((t) =>
            t.id === id ? { ...t, completed: !nextCompleted } : t
          ),
        }));
      }
    );
  };

  const handleDeletePlannerTask = (id: string) => {
    const removed = state.plannerTasks.find((t) => t.id === id);
    if (!removed) return;

    applyStateWithSignalDelta(
      (prev) => ({
        ...prev,
        plannerTasks: prev.plannerTasks.filter((t) => t.id !== id),
      }),
      'deadline removed'
    );
    showToast(`Removed "${removed.title}".`, 'Undo', () => {
      setState((prev) => ({
        ...prev,
        plannerTasks: [...prev.plannerTasks, removed],
      }));
    });
  };

  const handlePromoteToTodayFocus = (task: PlannerTask) => {
    const alreadyExists = state.focusTasks.some(
      (f) => f.title.toLowerCase() === task.title.toLowerCase()
    );
    if (alreadyExists) {
      showToast(`"${task.title}" is already in Today's focus.`);
      return;
    }
    setState((prev) => ({
      ...prev,
      focusTasks: [
        {
          id: `focus-${Date.now()}`,
          subject: task.subject,
          title: `Start: ${task.title}`,
          completed: false,
        },
        ...prev.focusTasks,
      ],
    }));
    showToast(`Added "${task.title}" to Today's focus on Home.`);
  };

  // Insights handlers
  const handleEnableWindDownReminder = () => {
    setState((prev) => ({
      ...prev,
      notifications: { ...prev.notifications, windDownReminders: true },
    }));
    showToast('Gentle wind-down reminder turned on.');
  };

  const handleDismissInsight = (id: string) => {
    setState((prev) => ({
      ...prev,
      insights: prev.insights.map((ins) =>
        ins.id === id ? { ...ins, dismissed: true } : ins
      ),
    }));
    showToast('Insight dismissed.', 'Undo', () => {
      setState((prev) => ({
        ...prev,
        insights: prev.insights.map((ins) =>
          ins.id === id ? { ...ins, dismissed: false } : ins
        ),
      }));
    });
  };

  const handleRestoreInsights = () => {
    setState((prev) => ({
      ...prev,
      insights: prev.insights.map((ins) => ({ ...ins, dismissed: false })),
    }));
    showToast('Restored all insight cards.');
  };

  // Daily Check-in submission
  const handleSubmitCheckIn = (entry: {
    mood: MoodOption;
    sleep: SleepRangeOption;
    workload: WorkloadFeelOption;
    note?: string;
  }) => {
    const newEntry = {
      id: `ci-${Date.now()}`,
      dateLabel: 'Today',
      timestamp: new Date().toISOString(),
      ...entry,
    };

    applyStateWithSignalDelta(
      (prev) => ({
        ...prev,
        checkIns: [newEntry, ...prev.checkIns],
      }),
      'daily check-in saved'
    );
    showToast('Check-in saved. Your wellness signal is up to date.');
  };

  const handleDeleteCheckIn = (id: string) => {
    const removedIndex = state.checkIns.findIndex((c) => c.id === id);
    if (removedIndex === -1) return;
    const removedEntry = state.checkIns[removedIndex];

    applyStateWithSignalDelta(
      (prev) => ({
        ...prev,
        checkIns: prev.checkIns.filter((c) => c.id !== id),
      }),
      'check-in removed'
    );

    showToast(`Removed ${removedEntry.dateLabel}'s check-in.`, 'Undo', () => {
      setState((prev) => {
        const next = [...prev.checkIns];
        next.splice(Math.min(removedIndex, next.length), 0, removedEntry);
        return { ...prev, checkIns: next };
      });
    });
  };

  // Profile & Privacy handlers
  const handleUpdateTracking = (patch: Partial<TrackingPreferences>) => {
    applyStateWithSignalDelta(
      (prev) => ({
        ...prev,
        tracking: { ...prev.tracking, ...patch },
      }),
      'tracking preferences updated'
    );
    if (patch.trackingPaused === true) {
      showToast('Habit tracking paused. Your data remains private.');
    } else if (patch.trackingPaused === false) {
      showToast('Habit tracking resumed.');
    } else {
      showToast('Tracking preference saved.');
    }
  };

  const handleUpdateNotifications = (patch: Partial<NotificationPreferences>) => {
    setState((prev) => ({
      ...prev,
      notifications: { ...prev.notifications, ...patch },
    }));
    showToast('Notification preference updated.');
  };

  const handleExportData = () => {
    try {
      const blob = new Blob([JSON.stringify(state, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'mindshield-my-data.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('Exported your MindShield data as JSON.');
    } catch {
      showToast('Prepared your data export.');
    }
  };

  const handleDeletePersonalData = () => {
    setState((prev) => ({
      ...prev,
      checkIns: [],
      plannerTasks: [],
      focusTasks: [],
      scoreDeltaNotice: null,
    }));
    showToast('Personal check-ins and tasks deleted from this device.');
  };

  const handleResetDemoData = () => {
    const fresh = createSeedState();
    setState(fresh);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
    showToast('Demo data restored to Alex’s initial state.');
  };

  const handleSplashComplete = useCallback(() => {
    setFlowScreen((current) => {
      if (current !== 'splash') return current;
      if (authSession.user) return 'app';
      return authSession.hasCompletedOnboarding ? 'welcome' : 'onboarding';
    });
  }, [authSession.hasCompletedOnboarding, authSession.user]);

  const handleFinishOnboarding = useCallback(() => {
    setAuthSession((prev) => ({ ...prev, hasCompletedOnboarding: true }));
    setFlowScreen('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAuthSuccess = useCallback(
    (user: UserAccount) => {
      setAuthSession({ hasCompletedOnboarding: true, user });
      setActiveTab('home');
      setFlowScreen('app');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(
        user.isDemo
          ? 'Exploring MindShield in demo mode.'
          : `Welcome, ${user.firstName}. Your student space is ready.`
      );
    },
    [showToast]
  );

  const handleExploreDemo = useCallback(() => {
    handleAuthSuccess(DEMO_USER);
  }, [handleAuthSuccess]);

  const handleSignOut = useCallback(() => {
    setAuthSession((prev) => ({ ...prev, hasCompletedOnboarding: true, user: null }));
    setFlowScreen('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast('Signed out. Your local study data remains saved on this device.');
  }, [showToast]);

  const handleReplayOnboarding = useCallback(() => {
    setFlowScreen('onboarding');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activeUser = authSession.user ?? DEMO_USER;

  if (flowScreen === 'splash') {
    return (
      <>
        <SplashScreen onComplete={handleSplashComplete} />
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </>
    );
  }

  if (flowScreen === 'onboarding') {
    return (
      <>
        <OnboardingScreen onFinish={handleFinishOnboarding} />
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </>
    );
  }

  if (flowScreen === 'welcome') {
    return (
      <>
        <WelcomeScreen
          onCreateAccount={() => {
            setFlowScreen('signup');
            window.scrollTo({ top: 0 });
          }}
          onLogin={() => {
            setFlowScreen('login');
            window.scrollTo({ top: 0 });
          }}
          onExploreDemo={handleExploreDemo}
          onReplayOnboarding={handleReplayOnboarding}
        />
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </>
    );
  }

  if (flowScreen === 'signup') {
    return (
      <>
        <SignUpScreen
          onBack={() => setFlowScreen('welcome')}
          onGoToLogin={() => setFlowScreen('login')}
          onAuthSuccess={handleAuthSuccess}
        />
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </>
    );
  }

  if (flowScreen === 'login') {
    return (
      <>
        <LoginScreen
          onBack={() => setFlowScreen('welcome')}
          onGoToSignUp={() => setFlowScreen('signup')}
          onForgotPassword={(prefill) => {
            setForgotPrefillEmail(prefill);
            setFlowScreen('forgot-password');
          }}
          onExploreDemo={handleExploreDemo}
          onAuthSuccess={handleAuthSuccess}
        />
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </>
    );
  }

  if (flowScreen === 'forgot-password') {
    return (
      <>
        <ForgotPasswordScreen
          initialEmail={forgotPrefillEmail}
          onBackToLogin={() => setFlowScreen('login')}
        />
        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </>
    );
  }

  return (
    <>
      <NavigationShell
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        trackingPaused={state.tracking.trackingPaused}
        user={activeUser}
        onOpenHelp={() => setHelpModalState({ open: true, section: 'guide' })}
        onOpenSupport={() => setSupportModalOpen(true)}
      >
        {activeTab === 'home' && (
          <HomeScreen
            user={activeUser}
            signal={signal}
            scoreDeltaNotice={state.scoreDeltaNotice}
            focusTasks={state.focusTasks}
            plannerTasks={state.plannerTasks}
            digitalHabits={state.digitalHabits}
            nudge={state.nudge}
            weeklyTrend={state.weeklyTrend}
            latestCheckIn={state.checkIns[0]}
            showNudges={state.tracking.personalizedNudges && !state.tracking.trackingPaused}
            onToggleFocusTask={handleToggleFocusTask}
            onAcceptNudge={handleAcceptNudge}
            onDismissNudge={handleDismissNudge}
            onResetNudge={handleResetNudge}
            onNavigate={handleSelectTab}
            onOpenCalculation={() =>
              setHelpModalState({ open: true, section: 'calculation' })
            }
            onOpenGuide={() => setHelpModalState({ open: true, section: 'guide' })}
            onOpenSupport={() => setSupportModalOpen(true)}
          />
        )}

        {activeTab === 'insights' && (
          <InsightsScreen
            signal={signal}
            weeklyTrend={state.weeklyTrend}
            digitalHabits={state.digitalHabits}
            plannerTasks={state.plannerTasks}
            insights={state.insights}
            windDownReminderEnabled={state.notifications.windDownReminders}
            onEnableWindDownReminder={handleEnableWindDownReminder}
            onDismissInsight={handleDismissInsight}
            onRestoreInsights={handleRestoreInsights}
            onOpenCalculation={() =>
              setHelpModalState({ open: true, section: 'calculation' })
            }
            onOpenSupport={() => setSupportModalOpen(true)}
          />
        )}

        {activeTab === 'planner' && (
          <PlannerScreen
            tasks={state.plannerTasks}
            clusterAlert={clusterAlert}
            onAddTask={handleAddPlannerTask}
            onUpdateTask={handleUpdatePlannerTask}
            onToggleTask={handleTogglePlannerTask}
            onDeleteTask={handleDeletePlannerTask}
            onPromoteToTodayFocus={handlePromoteToTodayFocus}
            onNotify={(msg) => showToast(msg)}
          />
        )}

        {activeTab === 'checkin' && (
          <CheckInScreen
            userFirstName={activeUser.firstName}
            checkIns={state.checkIns}
            signal={signal}
            onSubmitCheckIn={handleSubmitCheckIn}
            onDeleteCheckIn={handleDeleteCheckIn}
            onGoHome={() => handleSelectTab('home')}
            onOpenSupport={() => setSupportModalOpen(true)}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileScreen
            user={activeUser}
            tracking={state.tracking}
            notifications={state.notifications}
            onUpdateTracking={handleUpdateTracking}
            onUpdateNotifications={handleUpdateNotifications}
            onOpenPrivacy={() => setPrivacyModalOpen(true)}
            onOpenSupport={() => setSupportModalOpen(true)}
            onOpenHelpGuide={() => setHelpModalState({ open: true, section: 'guide' })}
            onExportData={handleExportData}
            onDeletePersonalData={handleDeletePersonalData}
            onResetDemoData={handleResetDemoData}
            onReplayOnboarding={handleReplayOnboarding}
            onSignOut={handleSignOut}
            onNotify={(msg) => showToast(msg)}
          />
        )}
      </NavigationShell>

      <HowItWorksModal
        open={helpModalState.open}
        initialSection={helpModalState.section}
        onClose={() => setHelpModalState((prev) => ({ ...prev, open: false }))}
        signal={signal}
        onOpenSupport={() => setSupportModalOpen(true)}
      />

      <SupportResourcesModal
        open={supportModalOpen}
        onClose={() => setSupportModalOpen(false)}
        onNotify={(msg) => showToast(msg)}
      />

      <PrivacyModal
        open={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
        tracking={state.tracking}
        onTogglePause={() =>
          handleUpdateTracking({ trackingPaused: !state.tracking.trackingPaused })
        }
        onExportData={handleExportData}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </>
  );
}
