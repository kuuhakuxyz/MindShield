import assert from 'node:assert/strict';
import test from 'node:test';
import { buildHashForRoute, parseHashRoute } from './hashRouter.ts';

test('parseHashRoute resolves all dashboard tab hashes cleanly', () => {
  assert.deepEqual(parseHashRoute('#/home'), { flowScreen: 'app', activeTab: 'home' });
  assert.deepEqual(parseHashRoute('#/dashboard'), { flowScreen: 'app', activeTab: 'home' });
  assert.deepEqual(parseHashRoute('#/insights'), { flowScreen: 'app', activeTab: 'insights' });
  assert.deepEqual(parseHashRoute('#/planner'), { flowScreen: 'app', activeTab: 'planner' });
  assert.deepEqual(parseHashRoute('#/checkin'), { flowScreen: 'app', activeTab: 'checkin' });
  assert.deepEqual(parseHashRoute('#/check-in'), { flowScreen: 'app', activeTab: 'checkin' });
  assert.deepEqual(parseHashRoute('#/profile'), { flowScreen: 'app', activeTab: 'profile' });
});

test('parseHashRoute resolves all onboarding and authentication hashes cleanly', () => {
  assert.deepEqual(parseHashRoute('#/onboarding'), { flowScreen: 'onboarding' });
  assert.deepEqual(parseHashRoute('#/welcome'), { flowScreen: 'welcome' });
  assert.deepEqual(parseHashRoute('#/login'), { flowScreen: 'login' });
  assert.deepEqual(parseHashRoute('#/signup'), { flowScreen: 'signup' });
  assert.deepEqual(parseHashRoute('#/sign-up'), { flowScreen: 'signup' });
  assert.deepEqual(parseHashRoute('#/forgot-password'), { flowScreen: 'forgot-password' });
});

test('parseHashRoute handles trailing slashes, query fragments, and empty/unknown hashes', () => {
  assert.deepEqual(parseHashRoute('#/Insights/'), { flowScreen: 'app', activeTab: 'insights' });
  assert.deepEqual(parseHashRoute('#/login?next=home'), { flowScreen: 'login' });
  assert.equal(parseHashRoute(''), null);
  assert.equal(parseHashRoute('#/'), null);
  assert.equal(parseHashRoute('#/unknown-route'), null);
});

test('buildHashForRoute formats canonical hash paths for every screen state', () => {
  assert.equal(buildHashForRoute('splash', 'home'), '');
  assert.equal(buildHashForRoute('onboarding', 'home'), '#/onboarding');
  assert.equal(buildHashForRoute('welcome', 'home'), '#/welcome');
  assert.equal(buildHashForRoute('login', 'home'), '#/login');
  assert.equal(buildHashForRoute('signup', 'home'), '#/signup');
  assert.equal(buildHashForRoute('forgot-password', 'home'), '#/forgot-password');
  assert.equal(buildHashForRoute('app', 'home'), '#/home');
  assert.equal(buildHashForRoute('app', 'planner'), '#/planner');
  assert.equal(buildHashForRoute('app', 'profile'), '#/profile');
});
