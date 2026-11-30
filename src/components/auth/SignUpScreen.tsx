import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  HeartHandshake,
  Lock,
} from 'lucide-react';
import { UserAccount } from '../../types/mindshield';
import {
  deriveUserProfileFromInput,
  evaluatePasswordStrength,
  SignUpValidationErrors,
  validateSignUpForm,
} from '../../utils/authValidation';
import { MindShieldLogo } from '../brand/MindShieldLogo';
import { ModalSheet } from '../ui/ModalSheet';
import { GoogleDemoModal, GoogleMark } from './GoogleDemoModal';

interface SignUpScreenProps {
  onBack: () => void;
  onGoToLogin: () => void;
  onAuthSuccess: (user: UserAccount) => void;
}

export function SignUpScreen({
  onBack,
  onGoToLogin,
  onAuthSuccess,
}: SignUpScreenProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<SignUpValidationErrors>({});
  const [termsModalOpen, setTermsModalOpen] = useState(false);
  const [googleModalOpen, setGoogleModalOpen] = useState(false);
  const [createdUser, setCreatedUser] = useState<UserAccount | null>(null);

  const strength = password.length > 0 ? evaluatePasswordStrength(password) : null;

  const clearFieldError = (field: keyof SignUpValidationErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateSignUpForm({
      fullName,
      email,
      password,
      confirmPassword,
      acceptedTerms,
    });

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const derived = deriveUserProfileFromInput(fullName, email);
    setCreatedUser({
      ...derived,
      semester: 'Semester 2 · University Student',
      program: 'MindShield Alpha Companion',
      isDemo: false,
      provider: 'email',
    });
  };

  if (createdUser) {
    return (
      <div className="min-h-screen bg-[#F6F7FB] text-[#253047] flex items-center justify-center sm:p-6">
        <main className="w-full sm:max-w-[440px] min-h-screen sm:min-h-0 bg-white sm:rounded-[30px] sm:border sm:border-[#E9ECF2] sm:shadow-[0_20px_56px_rgba(23,35,56,0.08)] flex flex-col justify-between px-6 py-8 pb-safe animate-screen-in">
          <div className="flex items-center gap-2.5">
            <MindShieldLogo size="sm" variant="light" />
            <span className="text-[15px] font-extrabold tracking-tight text-[#172338]">
              MindShield
            </span>
          </div>

          <section className="py-10 text-center space-y-5">
            <div className="w-16 h-16 rounded-[22px] bg-[#DDF5E9] text-[#235D44] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>

            <div className="space-y-2">
              <h1 className="text-[26px] font-extrabold tracking-tight text-[#172338] leading-snug">
                Welcome to MindShield, {createdUser.firstName}.
              </h1>
              <p className="text-[15px] text-[#5E687B] leading-relaxed max-w-[330px] mx-auto">
                Your local student space is ready for{' '}
                <strong className="font-semibold text-[#172338]">{createdUser.email}</strong>.
              </p>
            </div>

            <div className="rounded-[18px] bg-[#FBF8F3] border border-[#EDE3D5] p-4 text-left space-y-1.5">
              <p className="text-xs font-bold text-[#172338] flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#4D9B79]" aria-hidden="true" />
                <span>Alpha prototype notice</span>
              </p>
              <p className="text-xs text-[#5E687B] leading-relaxed">
                This prototype saves your session locally in this browser—no remote server account
                was created and nothing is shared outside your device.
              </p>
            </div>
          </section>

          <button
            type="button"
            onClick={() => onAuthSuccess(createdUser)}
            className="w-full min-h-[50px] px-6 rounded-[16px] bg-[#24324A] hover:bg-[#172338] active:scale-[0.985] text-white text-[15px] font-bold inline-flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(36,50,74,0.18)] transition-all"
          >
            <span>Open my dashboard</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#253047] flex items-center justify-center sm:p-6">
      <main className="w-full sm:max-w-[440px] min-h-screen sm:min-h-0 bg-white sm:rounded-[30px] sm:border sm:border-[#E9ECF2] sm:shadow-[0_20px_56px_rgba(23,35,56,0.08)] flex flex-col px-6 pt-5 pb-8 pb-safe animate-screen-in">
        {/* Top Navigation */}
        <header className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to welcome"
            className="min-h-[44px] min-w-[44px] -ml-2 rounded-[14px] text-[#24324A] hover:bg-[#F6F7FB] flex items-center justify-center transition-colors"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-2">
            <MindShieldLogo size="sm" variant="light" />
            <span className="text-sm font-extrabold tracking-tight text-[#172338]">
              MindShield
            </span>
          </div>
          <div className="w-9" aria-hidden="true" />
        </header>

        {/* Title */}
        <div className="mt-4 space-y-1.5">
          <h1 className="text-[26px] font-extrabold tracking-tight text-[#172338] leading-snug">
            Create your account
          </h1>
          <p className="text-[15px] text-[#5E687B] leading-relaxed">
            Let&apos;s make your student life a little more balanced.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {/* Full Name */}
          <div>
            <label
              htmlFor="signup-name"
              className="block text-[13px] font-bold text-[#172338] mb-1.5"
            >
              Full name
            </label>
            <input
              id="signup-name"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                clearFieldError('fullName');
              }}
              placeholder="Enter your name"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'signup-name-error' : undefined}
              className={`w-full min-h-[48px] px-4 rounded-[14px] border bg-[#FAFBFD] text-[15px] text-[#172338] placeholder:text-[#7B8496] transition-colors ${
                errors.fullName
                  ? 'border-[#C97B5A] bg-[#FBF8F3]'
                  : 'border-[#DCE1EC] focus:border-[#8578E8] focus:bg-white'
              }`}
            />
            {errors.fullName && (
              <p
                id="signup-name-error"
                role="alert"
                className="mt-1.5 text-xs font-semibold text-[#8F4A2F] flex items-center gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.fullName}</span>
              </p>
            )}
          </div>

          {/* University Email */}
          <div>
            <label
              htmlFor="signup-email"
              className="block text-[13px] font-bold text-[#172338] mb-1.5"
            >
              University email
            </label>
            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearFieldError('email');
              }}
              placeholder="name@university.edu"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'signup-email-error' : undefined}
              className={`w-full min-h-[48px] px-4 rounded-[14px] border bg-[#FAFBFD] text-[15px] text-[#172338] placeholder:text-[#7B8496] transition-colors ${
                errors.email
                  ? 'border-[#C97B5A] bg-[#FBF8F3]'
                  : 'border-[#DCE1EC] focus:border-[#8578E8] focus:bg-white'
              }`}
            />
            {errors.email && (
              <p
                id="signup-email-error"
                role="alert"
                className="mt-1.5 text-xs font-semibold text-[#8F4A2F] flex items-center gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="signup-password"
              className="block text-[13px] font-bold text-[#172338] mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearFieldError('password');
                }}
                placeholder="Create a password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={errors.password ? 'signup-password-error' : 'signup-password-strength'}
                className={`w-full min-h-[48px] pl-4 pr-12 rounded-[14px] border bg-[#FAFBFD] text-[15px] text-[#172338] placeholder:text-[#7B8496] transition-colors ${
                  errors.password
                    ? 'border-[#C97B5A] bg-[#FBF8F3]'
                    : 'border-[#DCE1EC] focus:border-[#8578E8] focus:bg-white'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] rounded-[10px] text-[#5E687B] hover:text-[#172338] flex items-center justify-center"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Accessible Password Strength Meter (bars + text label) */}
            {strength && (
              <div id="signup-password-strength" className="mt-2 space-y-1.5" aria-live="polite">
                <div className="flex items-center justify-between gap-2">
                  <div className="grid grid-cols-3 gap-1.5 flex-1">
                    {[1, 2, 3].map((step) => {
                      const filled = step <= strength.score;
                      const barColor =
                        strength.level === 'strong'
                          ? 'bg-[#4D9B79]'
                          : strength.level === 'fair'
                          ? 'bg-[#8578E8]'
                          : 'bg-[#C97B5A]';
                      return (
                        <span
                          key={step}
                          className={`h-1.5 rounded-full transition-colors ${
                            filled ? barColor : 'bg-[#E9ECF2]'
                          }`}
                        />
                      );
                    })}
                  </div>
                  <span
                    className={`text-xs font-bold ${
                      strength.level === 'strong'
                        ? 'text-[#235D44]'
                        : strength.level === 'fair'
                        ? 'text-[#483BA8]'
                        : 'text-[#8F4A2F]'
                    }`}
                  >
                    Strength: {strength.label}
                  </span>
                </div>
                <p className="text-[11px] text-[#5E687B] leading-snug">{strength.hint}</p>
              </div>
            )}

            {errors.password && (
              <p
                id="signup-password-error"
                role="alert"
                className="mt-1.5 text-xs font-semibold text-[#8F4A2F] flex items-center gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.password}</span>
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="signup-confirm-password"
              className="block text-[13px] font-bold text-[#172338] mb-1.5"
            >
              Confirm password
            </label>
            <div className="relative">
              <input
                id="signup-confirm-password"
                type={showConfirmPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  clearFieldError('confirmPassword');
                }}
                placeholder="Confirm your password"
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={errors.confirmPassword ? 'signup-confirm-error' : undefined}
                className={`w-full min-h-[48px] pl-4 pr-12 rounded-[14px] border bg-[#FAFBFD] text-[15px] text-[#172338] placeholder:text-[#7B8496] transition-colors ${
                  errors.confirmPassword
                    ? 'border-[#C97B5A] bg-[#FBF8F3]'
                    : 'border-[#DCE1EC] focus:border-[#8578E8] focus:bg-white'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                className="absolute right-1 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] rounded-[10px] text-[#5E687B] hover:text-[#172338] flex items-center justify-center"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p
                id="signup-confirm-error"
                role="alert"
                className="mt-1.5 text-xs font-semibold text-[#8F4A2F] flex items-center gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.confirmPassword}</span>
              </p>
            )}
          </div>

          {/* Terms Checkbox */}
          <div className="pt-0.5">
            <div className="flex items-start gap-3">
              <button
                type="button"
                role="checkbox"
                id="signup-terms"
                aria-checked={acceptedTerms}
                aria-label="I agree to the Terms of Service and Privacy Policy"
                onClick={() => {
                  setAcceptedTerms((prev) => !prev);
                  clearFieldError('acceptedTerms');
                }}
                className={`mt-0.5 w-6 h-6 rounded-[8px] border flex items-center justify-center shrink-0 transition-colors ${
                  acceptedTerms
                    ? 'bg-[#24324A] border-[#24324A] text-white'
                    : errors.acceptedTerms
                    ? 'border-[#C97B5A] bg-[#FBF8F3]'
                    : 'border-[#C5CEDE] bg-white hover:border-[#8578E8]'
                }`}
              >
                {acceptedTerms && <Check className="w-3.5 h-3.5 stroke-[2.75]" aria-hidden="true" />}
              </button>
              <label
                htmlFor="signup-terms"
                onClick={() => {
                  setAcceptedTerms((prev) => !prev);
                  clearFieldError('acceptedTerms');
                }}
                className="text-xs text-[#5E687B] leading-relaxed cursor-pointer select-none"
              >
                I agree to the{' '}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setTermsModalOpen(true);
                  }}
                  className="font-bold text-[#24324A] underline underline-offset-2 hover:text-[#483BA8]"
                >
                  Terms of Service
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setTermsModalOpen(true);
                  }}
                  className="font-bold text-[#24324A] underline underline-offset-2 hover:text-[#483BA8]"
                >
                  Privacy Policy
                </button>
                .
              </label>
            </div>
            {errors.acceptedTerms && (
              <p
                role="alert"
                className="mt-1.5 text-xs font-semibold text-[#8F4A2F] flex items-center gap-1.5"
              >
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.acceptedTerms}</span>
              </p>
            )}
          </div>

          {/* Primary Submit */}
          <button
            type="submit"
            className="w-full min-h-[50px] px-6 rounded-[16px] bg-[#24324A] hover:bg-[#172338] active:scale-[0.985] text-white text-[15px] font-bold shadow-[0_8px_20px_rgba(36,50,74,0.18)] transition-all"
          >
            Create account
          </button>
        </form>

        {/* OR Divider */}
        <div className="my-5 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-[#E9ECF2]" />
          <span className="text-xs font-bold tracking-wider text-[#5E687B]">OR</span>
          <span className="h-px flex-1 bg-[#E9ECF2]" />
        </div>

        {/* Simulated Google Sign-Up */}
        <button
          type="button"
          onClick={() => setGoogleModalOpen(true)}
          className="w-full min-h-[50px] px-5 rounded-[16px] bg-white hover:bg-[#F6F7FB] active:scale-[0.985] border border-[#DCE1EC] text-[#172338] text-[15px] font-bold inline-flex items-center justify-center gap-2.5 transition-all"
        >
          <GoogleMark className="w-5 h-5" />
          <span>Continue with Google</span>
        </button>

        {/* Switch to Login */}
        <p className="mt-5 text-center text-sm text-[#5E687B]">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onGoToLogin}
            className="font-bold text-[#483BA8] hover:underline min-h-[36px] px-1"
          >
            Log in
          </button>
        </p>

        {/* Calm Reassurance Card */}
        <div className="mt-5 rounded-[18px] bg-[#FBF8F3] border border-[#EDE3D5] px-4 py-3.5 flex items-center gap-3">
          <div className="w-9 h-9 rounded-[12px] bg-[#DDF5E9] text-[#235D44] flex items-center justify-center shrink-0">
            <HeartHandshake className="w-4 h-4" aria-hidden="true" />
          </div>
          <p className="text-xs font-semibold text-[#172338] leading-relaxed">
            MindShield is here to support you, not judge you.
          </p>
        </div>
      </main>

      {/* Terms & Privacy Summary Modal */}
      <ModalSheet
        open={termsModalOpen}
        onClose={() => setTermsModalOpen(false)}
        title="Terms & Privacy Overview"
        subtitle="Clear, student-first commitments for this MindShield alpha prototype."
        maxWidthClass="max-w-md"
        footer={
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setAcceptedTerms(true);
                clearFieldError('acceptedTerms');
                setTermsModalOpen(false);
              }}
              className="min-h-[44px] px-5 rounded-[14px] bg-[#24324A] hover:bg-[#172338] text-white text-sm font-semibold"
            >
              Got it &amp; agree
            </button>
          </div>
        }
      >
        <div className="space-y-3 text-sm text-[#5E687B] leading-relaxed">
          <p>
            <strong className="text-[#172338]">Wellness companion, not medical care:</strong>{' '}
            MindShield offers approximate wellness indicators and study-pacing nudges. It never
            diagnoses burnout, depression, or anxiety.
          </p>
          <p>
            <strong className="text-[#172338]">Private by default:</strong> Your habits, planner
            tasks, and check-ins stay local to your browser in this alpha prototype and are never
            shared with lecturers or university administration.
          </p>
          <p>
            <strong className="text-[#172338]">Full control:</strong> You can pause tracking,
            export your JSON data, or delete your saved entries anytime from Profile &amp; settings.
          </p>
        </div>
      </ModalSheet>

      <GoogleDemoModal
        open={googleModalOpen}
        onClose={() => setGoogleModalOpen(false)}
        onSelectAccount={(user) => {
          setGoogleModalOpen(false);
          onAuthSuccess(user);
        }}
      />
    </div>
  );
}
