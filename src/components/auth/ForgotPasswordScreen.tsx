import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { validateForgotPasswordEmail } from '../../utils/authValidation';
import { MindShieldLogo } from '../brand/MindShieldLogo';

interface ForgotPasswordScreenProps {
  initialEmail?: string;
  onBackToLogin: () => void;
}

export function ForgotPasswordScreen({
  initialEmail = '',
  onBackToLogin,
}: ForgotPasswordScreenProps) {
  const [email, setEmail] = useState(initialEmail);
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [resentCount, setResentCount] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateForgotPasswordEmail(email);
    if (!check.valid) {
      setError(check.error ?? 'Check that your email address looks correct.');
      return;
    }
    setError(null);
    setSentTo(email.trim().toLowerCase());
  };

  return (
    <div className="min-h-screen bg-[#F6F7FB] text-[#253047] flex items-center justify-center sm:p-6">
      <main className="w-full sm:max-w-[440px] min-h-screen sm:min-h-0 bg-white sm:rounded-[30px] sm:border sm:border-[#E9ECF2] sm:shadow-[0_20px_56px_rgba(23,35,56,0.08)] flex flex-col justify-between px-6 pt-5 pb-8 pb-safe animate-screen-in">
        <div>
          {/* Top bar */}
          <header className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToLogin}
              aria-label="Back to log in"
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

          {sentTo ? (
            <section className="mt-10 text-center space-y-5 animate-screen-in">
              <div className="w-16 h-16 rounded-[22px] bg-[#DDF5E9] text-[#235D44] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>

              <div className="space-y-2">
                <h1 className="text-[25px] font-extrabold tracking-tight text-[#172338] leading-snug">
                  Reset link prepared
                </h1>
                <p className="text-[15px] text-[#5E687B] leading-relaxed max-w-[330px] mx-auto">
                  If an account exists for{' '}
                  <strong className="font-semibold text-[#172338]">{sentTo}</strong>, a password
                  reset link would be on its way.
                </p>
              </div>

              <div className="rounded-[18px] bg-[#FBF8F3] border border-[#EDE3D5] p-4 text-left space-y-1">
                <p className="text-xs font-bold text-[#172338]">Prototype simulation</p>
                <p className="text-xs text-[#5E687B] leading-relaxed">
                  No real email is sent in this frontend-only alpha. You can return to log in and
                  use any valid email with a 6+ character password, or explore the demo directly.
                </p>
              </div>

              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={onBackToLogin}
                  className="w-full min-h-[50px] px-6 rounded-[16px] bg-[#24324A] hover:bg-[#172338] active:scale-[0.985] text-white text-[15px] font-bold transition-all"
                >
                  Back to log in
                </button>
                <button
                  type="button"
                  onClick={() => setResentCount((c) => c + 1)}
                  className="w-full min-h-[46px] px-4 rounded-[14px] bg-[#F6F7FB] hover:bg-[#E9ECF2] text-[#24324A] text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {resentCount > 0
                      ? `Simulated link resent (${resentCount})`
                      : 'Resend reset link'}
                  </span>
                </button>
              </div>
            </section>
          ) : (
            <section className="mt-6 space-y-6">
              <div className="w-12 h-12 rounded-[16px] bg-[#E3F0FC] text-[#2E5988] flex items-center justify-center">
                <Mail className="w-6 h-6" aria-hidden="true" />
              </div>

              <div className="space-y-1.5">
                <h1 className="text-[26px] font-extrabold tracking-tight text-[#172338] leading-snug">
                  Reset your password
                </h1>
                <p className="text-[15px] text-[#5E687B] leading-relaxed">
                  Enter your university email and we&apos;ll help you get back into your space.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="forgot-email"
                    className="block text-[13px] font-bold text-[#172338] mb-1.5"
                  >
                    University email
                  </label>
                  <input
                    id="forgot-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="name@university.edu"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'forgot-email-error' : undefined}
                    className={`w-full min-h-[48px] px-4 rounded-[14px] border bg-[#FAFBFD] text-[15px] text-[#172338] placeholder:text-[#7B8496] transition-colors ${
                      error
                        ? 'border-[#C97B5A] bg-[#FBF8F3]'
                        : 'border-[#DCE1EC] focus:border-[#8578E8] focus:bg-white'
                    }`}
                  />
                  {error && (
                    <p
                      id="forgot-email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-semibold text-[#8F4A2F] flex items-center gap-1.5"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{error}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[50px] px-6 rounded-[16px] bg-[#24324A] hover:bg-[#172338] active:scale-[0.985] text-white text-[15px] font-bold shadow-[0_8px_20px_rgba(36,50,74,0.18)] transition-all"
                >
                  Send reset link
                </button>
              </form>
            </section>
          )}
        </div>

        {!sentTo && (
          <footer className="mt-8 text-center">
            <button
              type="button"
              onClick={onBackToLogin}
              className="min-h-[44px] px-4 rounded-[12px] text-sm font-bold text-[#483BA8] hover:bg-[#E9E5FF]/50 transition-colors"
            >
              Remembered it? Back to log in
            </button>
          </footer>
        )}
      </main>
    </div>
  );
}
