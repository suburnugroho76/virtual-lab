import React from 'react';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import type { ToastMessage } from '../types/lab';

interface ToastStackProps {
  toasts: ToastMessage[];
}

export const ToastStack: React.FC<ToastStackProps> = ({ toasts }) => {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-[calc(100vw-2.5rem)] pointer-events-none no-print"
    >
      {toasts.map((toast) => {
        const style =
          toast.type === 'success'
            ? 'bg-emerald-50/95 dark:bg-[#041d1c]/95 border-emerald-400 dark:border-emerald-400/70 text-emerald-900 dark:text-emerald-100 shadow-[0_8px_24px_rgba(16,185,129,0.2)] dark:shadow-[0_0_24px_rgba(52,211,153,0.28)]'
            : toast.type === 'danger'
              ? 'bg-rose-50/95 dark:bg-[#210710]/95 border-rose-400 dark:border-rose-500/70 text-rose-900 dark:text-rose-100 shadow-[0_8px_24px_rgba(244,63,94,0.2)] dark:shadow-[0_0_24px_rgba(244,63,94,0.28)]'
              : toast.type === 'warning'
                ? 'bg-amber-50/95 dark:bg-[#201404]/95 border-amber-400 dark:border-amber-400/70 text-amber-900 dark:text-amber-100 shadow-[0_8px_24px_rgba(245,158,11,0.2)] dark:shadow-[0_0_24px_rgba(251,191,36,0.25)]'
                : 'bg-sky-50/95 dark:bg-[#041628]/95 border-sky-400 dark:border-cyan-400/70 text-sky-900 dark:text-cyan-100 shadow-[0_8px_24px_rgba(2,132,199,0.2)] dark:shadow-[0_0_24px_rgba(0,240,255,0.28)]';

        const Icon =
          toast.type === 'success'
            ? CheckCircle2
            : toast.type === 'warning' || toast.type === 'danger'
              ? AlertTriangle
              : Info;

        return (
          <div
            key={toast.id}
            className={`animate-toast-in pointer-events-auto px-4 py-3 rounded-xl border backdrop-blur-md text-xs sm:text-sm font-semibold flex items-center gap-2.5 ${style}`}
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{toast.text}</span>
          </div>
        );
      })}
    </div>
  );
};
