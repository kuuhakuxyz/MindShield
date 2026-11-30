import React, { useEffect, useId, useState } from 'react';
import { Activity, HeartHandshake, ShieldCheck } from 'lucide-react';
import { RiskLevel } from '../../types/mindshield';

interface RiskGaugeProps {
  score: number;
  level: RiskLevel;
  statusLabel: string;
}

const LEVEL_STYLES: Record<
  RiskLevel,
  {
    gradStart: string;
    gradEnd: string;
    knobBorder: string;
    badgeBg: string;
    textAccent: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  low: {
    gradStart: '#66BA95',
    gradEnd: '#3F8B6A',
    knobBorder: '#3F8B6A',
    badgeBg: 'bg-[#DDF5E9]/85',
    textAccent: 'text-[#235D44]',
    Icon: ShieldCheck,
  },
  moderate: {
    gradStart: '#9B90F2',
    gradEnd: '#6E61D8',
    knobBorder: '#6E61D8',
    badgeBg: 'bg-[#E9E5FF]/85',
    textAccent: 'text-[#483BA8]',
    Icon: Activity,
  },
  elevated: {
    gradStart: '#D99375',
    gradEnd: '#B96645',
    knobBorder: '#B96645',
    badgeBg: 'bg-[#F6E6DF]/90',
    textAccent: 'text-[#823F25]',
    Icon: HeartHandshake,
  },
};

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArcFlag = Math.abs(endAngle - startAngle) > 180 ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArcFlag} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

export function RiskGauge({ score, level, statusLabel }: RiskGaugeProps) {
  const gradientId = useId();
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setAnimatedScore(score);
    });
    return () => cancelAnimationFrame(raf);
  }, [score]);

  const cx = 120;
  const cy = 114;
  const radius = 88;
  const strokeWidth = 14;
  const semiCircumference = Math.PI * radius;

  const clamped = Math.max(0, Math.min(100, animatedScore));
  const dashOffset = semiCircumference * (1 - clamped / 100);

  // Angle maps 0 -> 180deg (left) to 100 -> 360deg (right)
  const knobAngle = 180 + (clamped / 100) * 180;
  const knobPos = polarToCartesian(cx, cy, radius, knobAngle);

  // Calibrated zone arcs (0-34 Low, 35-64 Moderate, 65-100 Elevated)
  const lowZonePath = describeArc(cx, cy, radius, 180, 180 + 0.34 * 180);
  const modZonePath = describeArc(cx, cy, radius, 180 + 0.36 * 180, 180 + 0.64 * 180);
  const highZonePath = describeArc(cx, cy, radius, 180 + 0.66 * 180, 360);
  const fullArcPath = describeArc(cx, cy, radius, 180, 360);

  // Subtle inner reference dots
  const tickAngles = [180, 216, 252, 288, 324, 360];

  const style = LEVEL_STYLES[level];
  const StatusIcon = style.Icon;

  return (
    <div
      className="flex flex-col items-center justify-center pt-1 pb-1"
      aria-label={`Wellness signal ${score} out of 100, ${statusLabel}`}
    >
      <div className="relative w-[240px] h-[134px] flex items-end justify-center">
        <svg
          viewBox="0 0 240 132"
          className="w-full h-full overflow-visible"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={style.gradStart} />
              <stop offset="100%" stopColor={style.gradEnd} />
            </linearGradient>
          </defs>

          {/* Soft 3-zone reference track so score position has immediate visual meaning */}
          <path
            d={lowZonePath}
            fill="none"
            stroke="#DDF5E9"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <path
            d={modZonePath}
            fill="none"
            stroke="#ECE8FF"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <path
            d={highZonePath}
            fill="none"
            stroke="#F4E4DC"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Subtle inner scale ticks */}
          {tickAngles.map((angle) => {
            const p = polarToCartesian(cx, cy, radius - 17, angle);
            return (
              <circle
                key={angle}
                cx={p.x}
                cy={p.y}
                r={1.75}
                fill="#CBD3E1"
              />
            );
          })}

          {/* Active gradient progress arc */}
          <path
            d={fullArcPath}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={semiCircumference}
            strokeDashoffset={dashOffset}
            style={{
              transition: 'stroke-dashoffset 550ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />

          {/* Calibrated white-ringed score marker */}
          <circle
            cx={knobPos.x}
            cy={knobPos.y}
            r={8}
            fill="#FFFFFF"
            stroke={style.knobBorder}
            strokeWidth={3.5}
          />
        </svg>

        <div className="absolute bottom-1 flex flex-col items-center">
          <div className="flex items-baseline gap-1 tabular-nums">
            <span className="text-[40px] font-extrabold tracking-tight text-[#172338] leading-none">
              {score}
            </span>
            <span className="text-sm font-semibold text-[#5E687B]">/ 100</span>
          </div>
          <div
            className={`mt-2 flex items-center gap-1.5 text-[13px] font-bold ${style.textAccent}`}
          >
            <StatusIcon className="w-4 h-4 shrink-0" />
            <span>{statusLabel}</span>
          </div>
        </div>
      </div>

      {/* Accessible range scale legend */}
      <div className="w-full max-w-[248px] flex items-center justify-between text-[11px] font-medium text-[#5E687B] mt-2 tabular-nums">
        <span className={level === 'low' ? 'font-bold text-[#235D44]' : ''}>0–34 Low</span>
        <span className={level === 'moderate' ? 'font-bold text-[#483BA8]' : ''}>
          35–64 Moderate
        </span>
        <span className={level === 'elevated' ? 'font-bold text-[#823F25]' : ''}>
          65+ Elevated
        </span>
      </div>
    </div>
  );
}
