import { AppFlowScreen, TabId } from '../types/mindshield';

export interface HashRouteMatch {
  flowScreen: AppFlowScreen;
  activeTab?: TabId;
}

const TAB_ROUTES: Record<string, TabId> = {
  home: 'home',
  dashboard: 'home',
  insights: 'insights',
  planner: 'planner',
  checkin: 'checkin',
  'check-in': 'checkin',
  profile: 'profile',
};

const AUTH_ROUTES: Record<string, AppFlowScreen> = {
  onboarding: 'onboarding',
  welcome: 'welcome',
  login: 'login',
  signup: 'signup',
  'sign-up': 'signup',
  'forgot-password': 'forgot-password',
};

/**
 * Parses a URL hash (e.g. "#/planner", "#insights", "#/login") into a known MindShield route.
 * Returns null when the hash is empty or unrecognized so startup splash/default routing applies.
 */
export function parseHashRoute(rawHash: string): HashRouteMatch | null {
  const cleaned = rawHash
    .replace(/^#/, '')
    .replace(/^\/+/, '')
    .replace(/\/+$/, '')
    .split('?')[0]
    .trim()
    .toLowerCase();

  if (!cleaned) {
    return null;
  }

  if (cleaned in TAB_ROUTES) {
    return {
      flowScreen: 'app',
      activeTab: TAB_ROUTES[cleaned],
    };
  }

  if (cleaned in AUTH_ROUTES) {
    return {
      flowScreen: AUTH_ROUTES[cleaned],
    };
  }

  return null;
}

/**
 * Serializes the current screen and tab into a clean GitHub Pages-compatible hash URL.
 */
export function buildHashForRoute(flowScreen: AppFlowScreen, activeTab: TabId): string {
  if (flowScreen === 'splash') {
    return '';
  }
  if (flowScreen === 'app') {
    return `#/${activeTab}`;
  }
  return `#/${flowScreen}`;
}
