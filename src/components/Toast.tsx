import React, { useEffect } from 'react';
import { useEventContext } from '../context/EventContext';
import { Icons } from './Icons';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useEventContext();

  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = setTimeout(() => {
      removeToast(toasts[toasts.length - 1].id);
    }, 4500);
    return () => clearTimeout(timer);
  }, [toasts, removeToast]);

  if (toasts.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="System Notifications"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none"
    >
      {toasts.map((toast) => {
        const getStyles = () => {
          switch (toast.type) {
            case 'success':
              return {
                border: 'border-emerald-500/60 shadow-[0_0_20px_rgba(16,185,129,0.2)]',
                icon: <Icons.CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" aria-hidden="true" />,
                badge: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40',
              };
            case 'warning':
              return {
                border: 'border-amber-500/60 shadow-[0_0_20px_rgba(245,158,11,0.2)]',
                icon: <Icons.AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />,
                badge: 'bg-amber-950/80 text-amber-300 border-amber-500/40',
              };
            case 'error':
              return {
                border: 'border-rose-500/60 shadow-[0_0_20px_rgba(244,63,94,0.2)]',
                icon: <Icons.X className="w-5 h-5 text-rose-400 shrink-0" aria-hidden="true" />,
                badge: 'bg-rose-950/80 text-rose-300 border-rose-500/40',
              };
            case 'info':
            default:
              return {
                border: 'border-cyan-500/60 shadow-[0_0_20px_rgba(6,182,212,0.2)]',
                icon: <Icons.Zap className="w-5 h-5 text-cyan-400 shrink-0" aria-hidden="true" />,
                badge: 'bg-cyan-950/80 text-cyan-300 border-cyan-500/40',
              };
          }
        };

        const styles = getStyles();

        return (
          <div
            key={toast.id}
            role="alert"
            aria-atomic="true"
            className={`pointer-events-auto bg-slate-950/95 backdrop-blur-xl border rounded-xl p-3.5 flex items-start gap-3 transition-all duration-300 transform translate-y-0 ${styles.border}`}
          >
            <div className="mt-0.5">{styles.icon}</div>
            <div className="flex-1 min-w-0 font-mono">
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider truncate">
                  {toast.title}
                </h4>
                <button
                  onClick={() => removeToast(toast.id)}
                  type="button"
                  aria-label={`Dismiss notification: ${toast.title}`}
                  className="text-slate-500 hover:text-white transition focus:outline-none focus:ring-1 focus:ring-slate-400 rounded"
                >
                  <Icons.X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                {toast.message}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
