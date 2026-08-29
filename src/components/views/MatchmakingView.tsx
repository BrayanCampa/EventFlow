import React from 'react';
import { useEventContext } from '../../context/EventContext';
import { Icons } from '../Icons';

export const MatchmakingView: React.FC = () => {
  const { matches, arenas, openModal } = useEventContext();

  const activeCount = matches.filter(m => m.status === 'active').length;
  const completedCount = matches.filter(m => m.status === 'completed').length;

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full font-mono">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-2 py-0.5 rounded">
              COMBAT ARENA ENGINE
            </span>
            <span className="text-xs text-slate-500">ARENAS.v3</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            PromptWars Matchmaking & Arenas
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Orchestrate live adversarial prompt duels, LLM red teaming, and autonomous agent showdowns.
          </p>
        </div>

        <button
          onClick={() => openModal('match')}
          type="button"
          aria-label="Deploy a new prompt combat duel in an arena"
          className="flex items-center gap-2 px-4 py-2 text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.3)] transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-300"
        >
          <Icons.Swords className="w-4 h-4" aria-hidden="true" />
          Deploy New Duel
        </button>
      </div>

      {/* Arena Slots Grid */}
      <section aria-label="Active Combat Arena Slots" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {arenas.map((arena) => (
          <div
            key={arena.id}
            className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col justify-between"
            role="region"
            aria-label={`${arena.name} - ${arena.status}`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase font-bold text-slate-400">
                  {arena.name.split(' ')[0]} {arena.name.split(' ')[1]}
                </span>
                <span className="text-[9px] font-bold text-cyan-400 bg-cyan-950 px-1.5 py-0.5 rounded border border-cyan-500/30">
                  {arena.status.toUpperCase()}
                </span>
              </div>

              {arena.currentMatch ? (
                <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800/80 space-y-1.5">
                  <div className="text-xs font-bold text-indigo-300 truncate">
                    {arena.currentMatch.teamA}
                  </div>
                  <div className="text-[10px] text-slate-500 font-bold" aria-hidden="true">VS</div>
                  <div className="text-xs font-bold text-cyan-300 truncate">
                    {arena.currentMatch.teamB}
                  </div>
                </div>
              ) : (
                <div className="py-6 text-center text-slate-500 text-[10px]">
                  Arena Standby / Awaiting Queue
                </div>
              )}
            </div>

            <div className="mt-3 pt-2 border-t border-slate-800 text-[10px] text-slate-500 flex justify-between">
              <span>{arena.currentMatch?.round || 'Next Slot: 03:00m'}</span>
              <span className="text-emerald-400 font-bold">{arena.currentMatch?.score || 'Active'}</span>
            </div>
          </div>
        ))}
      </section>

      {/* Matches Roster Table */}
      <section aria-label="Live Battle Registry Table" className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 shadow-lg">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Icons.Swords className="w-4 h-4 text-cyan-400" aria-hidden="true" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Live Battle Registry ({matches.length})
            </h3>
          </div>
          <div className="flex gap-2 text-[10px]" aria-live="polite">
            <span className="text-cyan-400">{activeCount} In Combat</span>
            <span className="text-slate-600" aria-hidden="true">•</span>
            <span className="text-emerald-400">{completedCount} Completed</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs" aria-label="Matchmaking and live battle registry">
            <thead className="bg-slate-950/80 text-[10px] uppercase text-slate-400 border-b border-slate-800">
              <tr>
                <th scope="col" className="py-3 px-4">Arena & Match</th>
                <th scope="col" className="py-3 px-4">Duel Category</th>
                <th scope="col" className="py-3 px-4">Combatants</th>
                <th scope="col" className="py-3 px-4">Result / Score</th>
                <th scope="col" className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {matches.map((m) => (
                <tr key={m.id} className="hover:bg-slate-950/50 transition">
                  <td className="py-3 px-4 font-mono">
                    <div className="font-bold text-white">{m.arenaName}</div>
                    <div className="text-[10px] text-slate-500">{m.round}</div>
                  </td>
                  <td className="py-3 px-4 font-mono text-xs text-slate-300">
                    <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[10px]">
                      {m.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-mono">
                    <div className="flex items-center gap-1.5 text-xs font-bold">
                      <span className="text-indigo-300">{m.teamA}</span>
                      <span className="text-[9px] text-slate-500 font-normal" aria-hidden="true">vs</span>
                      <span className="text-cyan-300">{m.teamB}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono">
                    {m.scoreA !== undefined && m.scoreB !== undefined ? (
                      <span className="text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30 text-[10px]">
                        {m.scoreA} - {m.scoreB}
                      </span>
                    ) : (
                      <span className="text-cyan-400 text-[10px]">Live Round</span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right font-mono">
                    <span
                      className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded border ${
                        m.status === 'completed'
                          ? 'bg-slate-950 text-slate-400 border-slate-800'
                          : m.status === 'active'
                          ? 'bg-cyan-950 text-cyan-300 border-cyan-500/40 animate-pulse'
                          : 'bg-purple-950 text-purple-300 border-purple-500/40'
                      }`}
                    >
                      {m.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
