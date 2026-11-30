import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Sparkles,
} from 'lucide-react';
import { UserAccount } from '../../types/mindshield';
import {
  deriveUserProfileFromInput,
  LoginValidationErrors,
  validateLoginForm,
} from '../../utils/authValidation';
import { MindShieldLogo } from '../brand/MindShieldLogo';
import { GoogleDemoModal, GoogleMark } from './GoogleDemoModal';

interface LoginScreenProps {
  onBack: () => void;
  onGoToSignUp: () => void;
  onForgotPassword: (prefillEmail: string) => void;
  onExploreDemo: () => void;
  onAuthSuccess: (user: UserAccount) => void;
}

export function LoginScreen({
  onBack,
  onGoToSignUp,
  onForgotPassword,
  onExploreDemo,
  onAuthSuccess,
}: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<LoginValidationErrors>({});
  const [googleModalOpen, setGoogleModalOpen] = useState(false);

  const clearFieldError = (field: keyof LoginValidationErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateLoginForm({ email, password });
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    const emailHandle = email.trim().split('@')[0] || 'Alex Morgan';
    const guessedName = emailHandle
      .split(/[._-]+/)
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');

    const derived = deriveUserProfileFromInput(guessedName || 'Alex Morgan', email);
    onAuthSuccess({
      ...derived,
      semester: 'Semester 2 · Year 2',
      program: 'B.Sc. Computer Science',
      isDemo: false,
      provider: 'email',
    });
  };

  const handleFillDemoCredentials = () => {
    setEmail('alex.morgan@university.edu');
    setPassword('MindShield2026!');
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#253047] flex items-center justify-center sm:p-6">
      <main className="w-full sm:max-w-[440px] min-h-screen sm:min-h-0 bg-white sm:rounded-[30px] sm:border sm:border-[#E9ECF2] sm:shadow-[0_20px_56px_rgba(23,35,56,0.08)] flex flex-col justify-between px-6 pt-5 pb-8 pb-safe animate-screen-in">
        <div>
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

          {/* Header copy */}
          <div className="mt-5 space-y-1.5">
            <h1 className="text-[26px] font-extrabold tracking-tight text-[#172338] leading-snug">
              Welcome back
            </h1>
            <p className="text-[15px] text-[#5E687B] leading-relaxed">
              Let&apos;s check in on your week and keep things steady.
            </p>
          </div>

          {/* Quick demo fill hint */}
          <div className="mt-5 rounded-[16px] bg-[#E9E5FF]/45 border border-[#DDD6FE] px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles className="w-4 h-4 text-[#483BA8] shrink-0" aria-hidden="true" />
              <span className="text-xs font-medium text-[#372B8A] truncate">
                Testing the alpha prototype?
              </span>
            </div>
            <button
              type="button"
              onClick={handleFillDemoCredentials}
              className="min-h-[34px] px-2.5 rounded-[10px] bg-white hover:bg-[#F6F7FB] text-xs font-bold text-[#483BA8] whitespace-nowrap shrink-0 transition-colors"
            >
              Fill sample
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            {/* University Email */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-[13px] font-bold text-[#172338] mb-1.5"
              >
                University email
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearFieldError('email');
                }}
                placeholder="name@university.edu"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'login-email-error' : undefined}
                className={`w-full min-h-[48px] px-4 rounded-[14px] border bg-[#FAFBFD] text-[15px] text-[#172338] placeholder:text-[#7B8496] transition-colors ${
                  errors.email
                    ? 'border-[#C97B5A] bg-[#FBF8F3]'
                    : 'border-[#DCE1EC] focus:border-[#8578E8] focus:bg-white'
                }`}
              />
              {errors.email && (
                <p
                  id="login-email-error"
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
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label
                  htmlFor="login-password"
                  className="block text-[13px] font-bold text-[#172338]"
                >
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => onForgotPassword(email)}
                  className="text-xs font-bold text-[#483BA8] hover:underline py-1"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearFieldError('password');
                  }}
                  placeholder="Enter your password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'login-password-error' : undefined}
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
              {errors.password && (
                <p
                  id="login-password-error"
                  role="alert"
                  className="mt-1.5 text-xs font-semibold text-[#8F4A2F] flex items-center gap-1.5"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.password}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full min-h-[50px] px-6 rounded-[16px] bg-[#24324A] hover:bg-[#172338] active:scale-[0.985] text-white text-[15px] font-bold shadow-[0_8px_20px_rgba(36,50,74,0.18)] transition-all"
            >
              Log in
            </button>
          </form>

          {/* OR Divider */}
          <div className="my-5 flex items-center gap-3" aria-hidden="true">
            <span className="h-px flex-1 bg-[#E9ECF2]" />
            <span className="text-xs font-bold tracking-wider text-[#5E687B]">OR</span>
            <span className="h-px flex-1 bg-[#E9ECF2]" />
          </div>

          {/* Simulated Google */}
          <button
            type="button"
            onClick={() => setGoogleModalOpen(true)}
            className="w-full min-h-[50px] px-5 rounded-[16px] bg-white hover:bg-[#F6F7FB] active:scale-[0.985] border border-[#DCE1EC] text-[#172338] text-[15px] font-bold inline-flex items-center justify-center gap-2.5 transition-all"
          >
            <GoogleMark className="w-5 h-5" />
            <span>Continue with Google</span>
          </button>

          {/* Guest / Demo & Sign up switch */}
          <div className="mt-5 text-center space-y-2">
            <button
              type="button"
              onClick={onExploreDemo}
              className="min-h-[40px] px-4 rounded-[12px] text-sm font-bold text-[#483BA8] hover:bg-[#E9E5FF]/50 transition-colors"
            >
              Explore demo instead
            </button>
            <p className="text-sm text-[#5E687B]">
              New to MindShield?{' '}
              <button
                type="button"
                onClick={onGoToSignUp}
                className="font-bold text-[#172338] hover:text-[#483BA8] hover:underline min-h-[36px] px-1"
              >
                Create account
              </button>
            </p>
          </div>
        </div>

        <footer className="mt-6 pt-4 border-t border-[#EFF2F7] text-center">
          <p className="text-xs text-[#5E687B] inline-flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-[#4D9B79]" aria-hidden="true" />
            <span>Mock local authentication · No external servers</span>
          </p>
        </footer>
      </main>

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
