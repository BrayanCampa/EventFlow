import React from 'react';
import { useEventContext } from '../context/EventContext';
import { Icons } from './Icons';
import type { EventCategory } from '../types/dashboard';

const CATEGORY_TABS: Array<{ id: string; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'checkin', label: 'Check-ins' },
  { id: 'match', label: 'Duels' },
  { id: 'judging', label: 'Judging' },
  { id: 'announcement', label: 'Broadcasts' },
  { id: 'system', label: 'System' },
];

export const ActivityFeed: React.FC = () => {
  const {
    filteredActivities,
    activities,
    selectedCategory,
    setSelectedCategory,
    clearActivities,
    isLive,
  } = useEventContext();

  const getCategoryIcon = (category: EventCategory) => {
    switch (category) {
      case 'checkin':
        return <Icons.QrCode className="w-4 h-4 text-emerald-400" />;
      case 'match':
        return <Icons.Swords className="w-4 h-4 text-cyan-400" />;
      case 'judging':
        return <Icons.Scale className="w-4 h-4 text-purple-400" />;
      case 'announcement':
        return <Icons.Megaphone className="w-4 h-4 text-amber-400" />;
      case 'system':
      default:
        return <Icons.Terminal className="w-4 h-4 text-indigo-400" />;
    }
  };

  return (
    <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 flex flex-col h-full shadow-sm">
      {/* Clean Timeline Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800/70">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300">
            <Icons.Activity className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-100 font-mono tracking-tight">
                Live Activity Feed
              </h3>
              {isLive && (
                <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Live
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400 font-sans">
              Real-time stream of access events, match duels, and judge scores
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400 bg-slate-950/80 px-2.5 py-1 rounded-lg border border-slate-800" role="status" aria-live="polite">
            {activities.length} events
          </span>

          <button
            onClick={clearActivities}
            type="button"
            aria-label="Clear all activity logs"
            title="Clear activity log"
            className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-950 rounded-lg border border-transparent hover:border-slate-800 transition text-xs font-mono flex items-center gap-1 cursor-pointer focus:outline-none focus:ring-1 focus:ring-rose-400"
          >
            <Icons.Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Clear</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <section aria-label="Activity Categories" className="flex items-center gap-1.5 overflow-x-auto py-3 no-scrollbar text-xs border-b border-slate-800/40 mb-3" role="group">
        {CATEGORY_TABS.map((tab) => {
          const isActive = selectedCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              aria-label={`Filter by ${tab.label}`}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-3 py-1 rounded-lg font-mono text-xs transition-all duration-150 cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400 ${
                isActive
                  ? 'bg-slate-800 text-white font-semibold border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/60'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </section>

      {/* Timeline Items List */}
      <div className="flex-1 overflow-y-auto max-h-[480px] pr-1 space-y-3" role="feed" aria-label="Live activities stream">
        {filteredActivities.length === 0 ? (
          <div className="py-12 text-center text-slate-500 flex flex-col items-center justify-center font-sans" role="status">
            <Icons.Activity className="w-6 h-6 text-slate-600 mb-2" aria-hidden="true" />
            <p className="text-xs font-semibold text-slate-400">No events matching this criteria</p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {isLive ? 'Waiting for telemetry signals...' : 'Live feed is paused.'}
            </p>
          </div>
        ) : (
          filteredActivities.map((event) => {
            return (
              <article
                key={event.id}
                aria-label={`Event: ${event.title}`}
                className="group bg-slate-950/50 hover:bg-slate-950/90 border border-slate-800/70 hover:border-slate-700/80 rounded-xl p-3.5 transition-all duration-150"
              >
                <div className="flex items-start gap-3">
                  {/* Category Icon */}
                  <div className="mt-0.5 p-2 rounded-lg bg-slate-900 border border-slate-800 shrink-0">
                    {getCategoryIcon(event.category)}
                  </div>

                  {/* Event Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h4 className="text-xs font-semibold font-mono text-slate-100 truncate group-hover:text-white transition-colors">
                        {event.title}
                      </h4>

                      <span className="text-[11px] font-mono text-slate-500 shrink-0 flex items-center gap-1">
                        <Icons.Clock className="w-3 h-3 text-slate-500" />
                        {event.timestamp}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-sans mb-2">
                      {event.description}
                    </p>

                    {/* Clean Metadata Badges */}
                    {event.metadata && (
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                        {event.metadata.arena && (
                          <span className="bg-slate-900 text-cyan-300 border border-slate-800 px-2 py-0.5 rounded">
                            {event.metadata.arena}
                          </span>
                        )}

                        {event.metadata.teamName && (
                          <span className="bg-slate-900 text-indigo-300 border border-slate-800 px-2 py-0.5 rounded">
                            {event.metadata.teamName}
                          </span>
                        )}

                        {event.metadata.score && (
                          <span className="bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded font-semibold">
                            {event.metadata.score}
                          </span>
                        )}

                        {event.metadata.participantName && (
                          <span className="bg-slate-900 text-slate-300 border border-slate-800 px-2 py-0.5 rounded">
                            {event.metadata.participantName}
                          </span>
                        )}

                        {event.metadata.station && (
                          <span className="bg-slate-900 text-slate-400 border border-slate-800 px-2 py-0.5 rounded">
                            {event.metadata.station}
                          </span>
                        )}

                        {event.metadata.badgeId && (
                          <span className="bg-slate-900 text-purple-300 border border-slate-800 px-2 py-0.5 rounded">
                            {event.metadata.badgeId}
                          </span>
                        )}

                        {event.metadata.judgeName && (
                          <span className="bg-slate-900 text-amber-300 border border-slate-800 px-2 py-0.5 rounded">
                            {event.metadata.judgeName}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
};
