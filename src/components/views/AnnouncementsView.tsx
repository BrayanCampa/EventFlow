import React, { useState } from 'react';
import { useEventContext } from '../../context/EventContext';
import { Icons } from '../Icons';

export const AnnouncementsView: React.FC = () => {
  const { announcements, openModal } = useEventContext();
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'urgent' | 'high' | 'normal'>('all');

  const filtered = announcements.filter(
    (a) => priorityFilter === 'all' || a.priority === priorityFilter
  );

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full font-mono">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-950/60 border border-amber-500/30 px-2 py-0.5 rounded">
              BROADCAST TRANSMISSION
            </span>
            <span className="text-xs text-slate-500">COMMS.PUSH</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Announcements & Screen Broadcasts
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Push instant high-priority alerts to terminal screens, Slack channels, and mobile attendee devices.
          </p>
        </div>

        <button
          onClick={() => openModal('announcement')}
          type="button"
          aria-label="Dispatch a new global broadcast"
          className="flex items-center gap-2 px-4 py-2 text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg shadow-[0_0_15px_rgba(245,158,11,0.3)] transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-300"
        >
          <Icons.Megaphone className="w-4 h-4" aria-hidden="true" />
          Dispatch Broadcast
        </button>
      </div>

      {/* Priority Filter Bar */}
      <section aria-label="Filter Announcements by Priority" className="flex items-center gap-2 p-3 bg-slate-900/80 rounded-xl border border-slate-800" role="group">
        {(['all', 'urgent', 'high', 'normal'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            aria-pressed={priorityFilter === tab}
            onClick={() => setPriorityFilter(tab)}
            className={`px-3 py-1 text-[10px] uppercase font-bold tracking-wider rounded-lg border transition focus:outline-none focus:ring-1 focus:ring-amber-400 ${
              priorityFilter === tab
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.15)]'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
            }`}
          >
            {tab === 'all' ? 'All Alerts' : tab}
          </button>
        ))}
      </section>

      {/* Announcements Stream */}
      <section aria-label="Announcements Feed" className="space-y-3" role="feed">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-slate-500 bg-slate-900/40 rounded-xl border border-slate-800" role="status">
            No announcements found for this filter criteria.
          </div>
        ) : (
          filtered.map((ann) => {
            const getTheme = () => {
              if (ann.priority === 'urgent') {
                return {
                  border: 'border-rose-500/40 bg-rose-950/20',
                  badge: 'bg-rose-950 text-rose-300 border-rose-500/40',
                  icon: <Icons.AlertTriangle className="w-4 h-4 text-rose-400" aria-hidden="true" />,
                };
              }
              if (ann.priority === 'high') {
                return {
                  border: 'border-amber-500/40 bg-amber-950/20',
                  badge: 'bg-amber-950 text-amber-300 border-amber-500/40',
                  icon: <Icons.Megaphone className="w-4 h-4 text-amber-400" aria-hidden="true" />,
                };
              }
              return {
                border: 'border-slate-800 bg-slate-900/80',
                badge: 'bg-slate-950 text-slate-400 border-slate-800',
                icon: <Icons.Zap className="w-4 h-4 text-cyan-400" aria-hidden="true" />,
              };
            };

            const theme = getTheme();

            return (
              <article
                key={ann.id}
                className={`p-4 rounded-xl border ${theme.border} transition-all duration-200`}
                aria-label={`Announcement: ${ann.title}`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">
                      {theme.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white font-mono">
                        {ann.title}
                      </h3>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-sans mt-0.5">
                        <span>Sender: <strong className="text-slate-200">{ann.author}</strong></span>
                        <span aria-hidden="true">•</span>
                        <span>Target: <strong className="text-indigo-300 uppercase">{ann.target}</strong></span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded border ${theme.badge}`}>
                      {ann.priority}
                    </span>
                    <span className="text-[10px] text-slate-500">
                      {ann.timestamp}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed font-sans pl-11">
                  {ann.message}
                </p>
              </article>
            );
          })
        )}
      </section>
    </div>
  );
};
