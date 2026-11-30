import React from 'react';

interface MindShieldLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'light' | 'dark';
  showGlow?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: 36,
  md: 44,
  lg: 64,
  xl: 88,
};

export function MindShieldLogo({
  size = 'md',
  variant = 'light',
  showGlow = false,
  className = '',
}: MindShieldLogoProps) {
  const px = SIZE_MAP[size];
  const isDark = variant === 'dark';

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: px, height: px }}
      aria-hidden="true"
    >
      {showGlow && (
        <span
          className="absolute inset-0 rounded-full blur-2xl opacity-55 animate-glow-breathe pointer-events-none"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(133,120,232,0.65) 0%, rgba(77,155,121,0.35) 55%, transparent 78%)'
              : 'radial-gradient(circle, rgba(233,229,255,0.95) 0%, rgba(221,245,233,0.65) 60%, transparent 80%)',
            transform: 'scale(1.55)',
          }}
        />
      )}

      <svg
        width={px}
        height={px}
        viewBox="0 0 88 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10"
      >
        <defs>
          <linearGradient id={`shieldBg-${variant}-${size}`} x1="12" y1="8" x2="76" y2="82" gradientUnits="userSpaceOnUse">
            {isDark ? (
              <>
                <stop offset="0%" stopColor="#2C3E5E" />
                <stop offset="100%" stopColor="#1B2A44" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="#2A3B58" />
                <stop offset="100%" stopColor="#172338" />
              </>
            )}
          </linearGradient>
          <linearGradient id={`leafGrad-${variant}-${size}`} x1="28" y1="24" x2="60" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#DDF5E9" />
            <stop offset="55%" stopColor="#7FD1AA" />
            <stop offset="100%" stopColor="#8578E8" />
          </linearGradient>
          <linearGradient id={`strokeGrad-${variant}-${size}`} x1="16" y1="12" x2="72" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E9E5FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#7FD1AA" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {/* Rounded ambient tile behind shield */}
        <rect
          x="4"
          y="4"
          width="80"
          height="80"
          rx="24"
          fill={`url(#shieldBg-${variant}-${size})`}
          stroke={isDark ? 'rgba(233,229,255,0.22)' : 'rgba(36,50,74,0.08)'}
          strokeWidth="1.5"
        />

        {/* Minimal geometric shield outline */}
        <path
          d="M44 17L65 24.8V42.4C65 56.1 55.8 66.8 44 71C32.2 66.8 23 56.1 23 42.4V24.8L44 17Z"
          fill="rgba(255,255,255,0.05)"
          stroke={`url(#strokeGrad-${variant}-${size})`}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Organic wellness leaf rising inside the shield */}
        <path
          d="M44 57C44 43 52.5 34.5 55.5 31.5C44.5 31 35 37.5 33.5 47.5C32.8 52.2 35.8 56.4 40.5 57H44Z"
          fill={`url(#leafGrad-${variant}-${size})`}
          fillOpacity="0.92"
        />
        {/* Calm harmonic wave / leaf stem */}
        <path
          d="M35.5 54.5C39.2 49.2 44.5 44.8 51.5 39.5"
          stroke="#172338"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.72"
        />
        {/* Subtle calm droplet / spark above leaf */}
        <circle cx="37" cy="33" r="2.6" fill="#E9E5FF" fillOpacity="0.9" />
      </svg>
    </div>
  );
}
