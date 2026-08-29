import React, { useState } from 'react';
import { useEventContext } from '../context/EventContext';
import { quickActionsData } from '../mocks/dashboardData';
import { Icons } from './Icons';

export const QuickActions: React.FC = () => {
  const { triggerQuickAction } = useEventContext();
  const [activeTrigger, setActiveTrigger] = useState<string | null>(null);

  const handleClick = (actionId: string) => {
    setActiveTrigger(actionId);
    triggerQuickAction(actionId);
    setTimeout(() => {
      setActiveTrigger(null);
    }, 400);
  };

  const getActionIcon = (category: string) => {
    switch (category) {
      case 'announcement':
        return <Icons.Megaphone className="w-4 h-4 text-amber-400" />;
      case 'checkin':
        return <Icons.QrCode className="w-4 h-4 text-emerald-400" />;
      case 'match':
        return <Icons.Swords className="w-4 h-4 text-cyan-400" />;
      case 'judging':
        return <Icons.Scale className="w-4 h-4 text-purple-400" />;
      default:
        return <Icons.Zap className="w-4 h-4 text-indigo-400" />;
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800/70">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
            <Icons.Zap className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
              Quick Operations & Dispatch
            </h3>
            <p className="text-[11px] text-slate-400 font-sans">
              Instant action triggers for event administrators
            </p>
          </div>
        </div>

        <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
          Ready
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActionsData.map((action) => {
          const isTriggered = activeTrigger === action.id;

          return (
            <button
              key={action.id}
              type="button"
              aria-label={`Execute action: ${action.title}`}
              onClick={() => handleClick(action.id)}
              className={`group text-left p-4 rounded-xl border transition-all duration-150 flex flex-col justify-between cursor-pointer bg-slate-950/60 hover:bg-slate-950/90 border-slate-800/80 hover:border-slate-700 focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                isTriggered ? 'border-slate-500 scale-[0.99]' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                    {getActionIcon(action.category)}
                  </div>
                  {action.badge && (
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                      {action.badge}
                    </span>
                  )}
                </div>

                <h4 className="text-xs font-bold font-mono text-slate-100 group-hover:text-white mb-1 transition-colors">
                  {action.title}
                </h4>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed font-sans">
                  {action.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-900 flex items-center justify-between text-xs font-mono text-slate-400">
                <span className="text-slate-300 group-hover:text-white flex items-center gap-1 font-semibold">
                  {isTriggered ? 'Dispatched' : 'Execute'}
                  <Icons.ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </span>
                {action.shortcut && (
                  <span className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded text-slate-500 text-[10px]">
                    {action.shortcut}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
