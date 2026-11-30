export type PasswordStrengthLevel = 'weak' | 'fair' | 'strong';

export interface PasswordStrengthResult {
  level: PasswordStrengthLevel;
  label: 'Weak' | 'Fair' | 'Strong';
  score: 1 | 2 | 3;
  hint: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmailFormat(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function evaluatePasswordStrength(password: string): PasswordStrengthResult {
  const trimmed = password;
  if (!trimmed || trimmed.length < 6) {
    return {
      level: 'weak',
      label: 'Weak',
      score: 1,
      hint: 'Use at least 6 characters with a mix of letters and numbers.',
    };
  }

  let points = 0;
  if (trimmed.length >= 8) points += 1;
  if (/[A-Z]/.test(trimmed) && /[a-z]/.test(trimmed)) points += 1;
  if (/\d/.test(trimmed)) points += 1;
  if (/[^A-Za-z0-9]/.test(trimmed)) points += 1;

  if (points >= 3 || trimmed.length >= 12) {
    return {
      level: 'strong',
      label: 'Strong',
      score: 3,
      hint: 'Great balance of length and variety.',
    };
  }

  return {
    level: 'fair',
    label: 'Fair',
    score: 2,
    hint: 'Add an uppercase letter, number, or symbol to make it stronger.',
  };
}

export interface SignUpFormInput {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}

export interface SignUpValidationErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  acceptedTerms?: string;
}

export function validateSignUpForm(input: SignUpFormInput): {
  valid: boolean;
  errors: SignUpValidationErrors;
} {
  const errors: SignUpValidationErrors = {};

  if (!input.fullName.trim()) {
    errors.fullName = 'Please enter your name.';
  } else if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter at least 2 characters for your name.';
  }

  if (!input.email.trim()) {
    errors.email = 'Please enter your university email.';
  } else if (!isValidEmailFormat(input.email)) {
    errors.email = 'Check that your email address looks correct.';
  }

  if (!input.password) {
    errors.password = 'Please create a password to continue.';
  } else if (input.password.length < 6) {
    errors.password = 'Use at least 6 characters for your password.';
  }

  if (!input.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (input.password !== input.confirmPassword) {
    errors.confirmPassword = "Your passwords don't match yet.";
  }

  if (!input.acceptedTerms) {
    errors.acceptedTerms = 'Please agree to the Terms of Service and Privacy Policy.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface LoginFormInput {
  email: string;
  password: string;
}

export interface LoginValidationErrors {
  email?: string;
  password?: string;
}

export function validateLoginForm(input: LoginFormInput): {
  valid: boolean;
  errors: LoginValidationErrors;
} {
  const errors: LoginValidationErrors = {};

  if (!input.email.trim()) {
    errors.email = 'Please enter your university email.';
  } else if (!isValidEmailFormat(input.email)) {
    errors.email = 'Check that your email address looks correct.';
  }

  if (!input.password) {
    errors.password = 'Please enter your password.';
  } else if (input.password.length < 6) {
    errors.password = 'Passwords are at least 6 characters long.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateForgotPasswordEmail(email: string): {
  valid: boolean;
  error?: string;
} {
  if (!email.trim()) {
    return { valid: false, error: 'Please enter the university email linked to your account.' };
  }
  if (!isValidEmailFormat(email)) {
    return { valid: false, error: 'Check that your email address looks correct.' };
  }
  return { valid: true };
}

export function deriveUserProfileFromInput(fullName: string, email: string) {
  const cleanName = fullName.trim() || 'Alex Morgan';
  const parts = cleanName.split(/\s+/).filter(Boolean);
  const firstName = parts[0] || 'Alex';
  const initials =
    parts.length >= 2
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : cleanName.slice(0, 2).toUpperCase();

  return {
    name: cleanName,
    firstName,
    initials,
    email: email.trim().toLowerCase(),
  };
}
