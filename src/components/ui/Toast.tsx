import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { ToastMessage } from '../../types/mindshield';

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-[78px] lg:bottom-6 left-4 right-4 lg:left-auto lg:right-6 lg:w-[388px] z-50 animate-screen-in"
    >
      <div className="bg-[#172338] text-white rounded-[16px] px-4 py-3 shadow-[0_14px_34px_rgba(23,35,56,0.24)] border border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <CheckCircle2 className="w-4 h-4 text-[#7BD4AA] shrink-0" aria-hidden="true" />
          <p className="text-[13.5px] font-medium leading-snug text-white">{toast.message}</p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {toast.actionLabel && toast.onAction && (
            <button
              type="button"
              onClick={() => {
                toast.onAction?.();
                onDismiss();
              }}
              className="px-3 py-1.5 min-h-[36px] rounded-[10px] text-xs font-bold bg-white/15 hover:bg-white/25 active:scale-[0.97] text-white transition-all whitespace-nowrap"
            >
              {toast.actionLabel}
            </button>
          )}
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-[10px] text-white/75 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
