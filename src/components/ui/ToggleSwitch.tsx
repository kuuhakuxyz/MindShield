import React from 'react';

interface ToggleSwitchProps {
  id: string;
  label: string;
  description?: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (nextValue: boolean) => void;
}

export function ToggleSwitch({
  id,
  label,
  description,
  checked,
  disabled = false,
  onChange,
}: ToggleSwitchProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="min-w-0 flex-1">
        <label
          htmlFor={id}
          className={`block text-[15px] font-semibold leading-snug cursor-pointer ${
            disabled ? 'text-[#7B8496]' : 'text-[#253047]'
          }`}
        >
          {label}
        </label>
        {description && (
          <p className="text-[13px] text-[#7B8496] mt-0.5 leading-relaxed">{description}</p>
        )}
      </div>

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex items-center shrink-0 min-h-[44px] px-1 rounded-full transition-colors ${
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        }`}
      >
        <span
          className={`w-12 h-7 rounded-full transition-colors duration-200 flex items-center px-1 ${
            checked ? 'bg-[#24324A]' : 'bg-[#D8DEE9]'
          }`}
        >
          <span
            className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
              checked ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </span>
      </button>
    </div>
  );
}
