import test from 'node:test';
import assert from 'node:assert/strict';
import {
  deriveUserProfileFromInput,
  evaluatePasswordStrength,
  validateForgotPasswordEmail,
  validateLoginForm,
  validateSignUpForm,
} from './authValidation';

test('password strength classifies weak, fair, and strong with text labels', () => {
  assert.equal(evaluatePasswordStrength('1234').label, 'Weak');
  assert.equal(evaluatePasswordStrength('abcdef').label, 'Fair');
  assert.equal(evaluatePasswordStrength('CalmStudy2026!').label, 'Strong');
});

test('sign-up validation reports friendly errors for invalid fields', () => {
  const res = validateSignUpForm({
    fullName: '',
    email: 'not-an-email',
    password: '123',
    confirmPassword: '456',
    acceptedTerms: false,
  });

  assert.equal(res.valid, false);
  assert.equal(res.errors.fullName, 'Please enter your name.');
  assert.equal(res.errors.email, 'Check that your email address looks correct.');
  assert.ok(res.errors.password);
  assert.equal(res.errors.confirmPassword, "Your passwords don't match yet.");
  assert.ok(res.errors.acceptedTerms);
});

test('sign-up validation passes for complete valid submission', () => {
  const res = validateSignUpForm({
    fullName: 'Maya Chen',
    email: 'maya.chen@university.edu',
    password: 'CalmStudy2026!',
    confirmPassword: 'CalmStudy2026!',
    acceptedTerms: true,
  });

  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, {});
});

test('login validation checks email format and password length', () => {
  const invalid = validateLoginForm({ email: 'bad', password: '' });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.errors.email, 'Check that your email address looks correct.');
  assert.equal(invalid.errors.password, 'Please enter your password.');

  const valid = validateLoginForm({ email: 'alex@student.edu', password: 'password123' });
  assert.equal(valid.valid, true);
});

test('forgot password validation validates email presence and format', () => {
  assert.equal(validateForgotPasswordEmail('').valid, false);
  assert.equal(validateForgotPasswordEmail('wrong@').valid, false);
  assert.equal(validateForgotPasswordEmail('alex@student.edu').valid, true);
});

test('deriveUserProfileFromInput extracts first name and initials accurately', () => {
  const profile = deriveUserProfileFromInput('Maya Lin Chen', 'MAYA@UNIVERSITY.EDU');
  assert.equal(profile.firstName, 'Maya');
  assert.equal(profile.initials, 'MC');
  assert.equal(profile.email, 'maya@university.edu');
});
