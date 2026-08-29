import React from 'react';
import { useEventContext } from '../context/EventContext';
import { Icons } from './Icons';
import type { StatMetric } from '../types/dashboard';

export const StatCards: React.FC = () => {
  const { stats } = useEventContext();

  const getAccentTheme = (color: StatMetric['accentColor']) => {
    switch (color) {
      case 'cyan':
        return {
          progress: 'bg-cyan-500',
          iconBg: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
          badge: 'text-cyan-400 bg-cyan-950/50 border-cyan-500/30',
        };
      case 'emerald':
        return {
          progress: 'bg-emerald-500',
          iconBg: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
          badge: 'text-emerald-400 bg-emerald-950/50 border-emerald-500/30',
        };
      case 'indigo':
        return {
          progress: 'bg-indigo-500',
          iconBg: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
          badge: 'text-indigo-400 bg-indigo-950/50 border-indigo-500/30',
        };
      case 'purple':
      default:
        return {
          progress: 'bg-purple-500',
          iconBg: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
          badge: 'text-purple-400 bg-purple-950/50 border-purple-500/30',
        };
    }
  };

  const cardsList = [
    {
      metric: stats.totalParticipants,
      icon: <Icons.Users className="w-4 h-4" />,
    },
    {
      metric: stats.checkins,
      icon: <Icons.QrCode className="w-4 h-4" />,
    },
    {
      metric: stats.activeMatches,
      icon: <Icons.Swords className="w-4 h-4" />,
    },
    {
      metric: stats.judgingCompleted,
      icon: <Icons.Scale className="w-4 h-4" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {cardsList.map(({ metric, icon }) => {
        const theme = getAccentTheme(metric.accentColor);

        return (
          <article
            key={metric.id}
            aria-label={`${metric.label}: ${metric.value}`}
            className="group bg-slate-900/80 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-700/80 rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 shadow-sm"
          >
            {/* Header: Label & Minimal Icon */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                  {metric.label}
                </span>
                <div className={`p-2 rounded-lg border transition-colors ${theme.iconBg}`}>
                  {icon}
                </div>
              </div>

              {/* Metric Value & Trend Badge */}
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-white">
                  {metric.value}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md border ${theme.badge}`}
                >
                  <Icons.ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                  {metric.change}
                </span>
              </div>

              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                {metric.sublabel}
              </p>
            </div>

            {/* Clean Thin Progress Line */}
            {metric.progress !== undefined && (
              <div className="mt-5 pt-4 border-t border-slate-800/60">
                <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1.5">
                  <span className="text-slate-500">Progress</span>
                  <span className="text-slate-200 font-semibold">{metric.progress}%</span>
                </div>
                <div
                  className="w-full h-1 bg-slate-950 rounded-full overflow-hidden"
                  role="progressbar"
                  aria-label={`${metric.label} Progress`}
                  aria-valuenow={metric.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${theme.progress}`}
                    style={{ width: `${Math.min(100, metric.progress)}%` }}
                  />
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
};
