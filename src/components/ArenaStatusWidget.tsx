import React from 'react';
import { useEventContext } from '../context/EventContext';
import { Icons } from './Icons';

export const ArenaStatusWidget: React.FC = () => {
  const { arenas } = useEventContext();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-400 border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            In Combat
          </span>
        );
      case 'judging':
        return (
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-purple-950/60 text-purple-300 border border-purple-500/30">
            <Icons.Scale className="w-3 h-3" />
            Judging
          </span>
        );
      case 'in_queue':
      default:
        return (
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-slate-400 px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
            <Icons.Clock className="w-3 h-3 text-slate-500" />
            Queued
          </span>
        );
    }
  };

  return (
    <section aria-label="PromptWars LLM Duel Arenas Status" className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between pb-3.5 border-b border-slate-800/70 mb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
            <Icons.Swords className="w-4 h-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
              PromptWars Arenas
            </h3>
            <p className="text-[11px] text-slate-400 font-sans">
              Live LLM duel arena status
            </p>
          </div>
        </div>

        <span className="text-[10px] font-mono text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800" role="status">
          4 Nodes
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {arenas.map((arena) => (
          <div
            key={arena.id}
            role="region"
            aria-label={`${arena.name}: ${arena.status}`}
            className="p-3.5 bg-slate-950/60 rounded-xl border border-slate-800/80 hover:border-slate-700 transition flex flex-col justify-between"
          >
            <div className="flex items-start justify-between gap-1.5 mb-2">
              <span className="text-xs font-mono font-semibold text-slate-200 truncate">
                {arena.name}
              </span>
              {getStatusBadge(arena.status)}
            </div>

            {arena.currentMatch ? (
              <div className="mt-1 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-semibold text-indigo-300 truncate max-w-[45%]">
                    {arena.currentMatch.teamA}
                  </span>
                  <span className="text-[10px] text-slate-600 uppercase px-1 font-semibold" aria-hidden="true">
                    vs
                  </span>
                  <span className="font-semibold text-cyan-300 truncate max-w-[45%] text-right">
                    {arena.currentMatch.teamB}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-2 border-t border-slate-900">
                  <span className="text-slate-500">{arena.currentMatch.round}</span>
                  <span className="text-emerald-400 font-semibold bg-emerald-950/50 px-1.5 py-0.2 rounded border border-emerald-800/30">
                    {arena.currentMatch.score || 'In Progress'}
                  </span>
                </div>
              </div>
            ) : (
              <div className="py-2.5 text-center text-slate-500 text-[11px] font-mono">
                Next duel scheduled in 03:45m
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
