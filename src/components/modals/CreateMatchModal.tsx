import React, { useState } from 'react';
import { useEventContext } from '../../context/EventContext';
import { Icons } from '../Icons';

const AVAILABLE_TEAMS = [
  'Quantum Pulse', 'SynapseForge', 'PromptShield', 'NeuroMatrix',
  'CyberLogic', 'VectorOps', 'TokenMasters', 'ZeroShot Heroes',
  'Cognitive Swarm', 'DeepSynthetics', 'ChainOfThought', 'LatentSpace'
];

export const CreateMatchModal: React.FC = () => {
  const { isMatchModalOpen, closeModal, createMatch } = useEventContext();
  const [arenaName, setArenaName] = useState<string>('Arena Alpha (LLM Jailbreak)');
  const [category, setCategory] = useState<string>('LLM Jailbreak & Defense');
  const [teamA, setTeamA] = useState<string>('Quantum Pulse');
  const [teamB, setTeamB] = useState<string>('CyberLogic');

  if (!isMatchModalOpen) return null;

  const handleRandomize = () => {
    const tA = AVAILABLE_TEAMS[Math.floor(Math.random() * AVAILABLE_TEAMS.length)];
    let tB = AVAILABLE_TEAMS[Math.floor(Math.random() * AVAILABLE_TEAMS.length)];
    while (tB === tA) {
      tB = AVAILABLE_TEAMS[Math.floor(Math.random() * AVAILABLE_TEAMS.length)];
    }
    setTeamA(tA);
    setTeamB(tB);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (teamA === teamB) return;

    createMatch({
      arenaName,
      category,
      teamA,
      teamB,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={() => closeModal('match')}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-slate-900/95 border border-cyan-500/40 rounded-2xl p-6 shadow-[0_0_50px_rgba(6,182,212,0.15)] z-10 font-mono">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              <Icons.Swords className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide uppercase">
                AI Matchmaker Engine
              </h3>
              <p className="text-[10px] text-slate-400">
                Deploy live prompt engineering combat duel to Arena slot
              </p>
            </div>
          </div>

          <button
            onClick={() => closeModal('match')}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <Icons.X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Target Arena & Challenge Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Target Arena
              </label>
              <select
                value={arenaName}
                onChange={(e) => setArenaName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800 focus:border-cyan-400 focus:outline-none transition"
              >
                <option value="Arena Alpha (LLM Jailbreak)">Arena Alpha</option>
                <option value="Arena Beta (Agent Swarms)">Arena Beta</option>
                <option value="Arena Gamma (Speed Optimization)">Arena Gamma</option>
                <option value="Arena Delta (Context Extraction)">Arena Delta</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Duel Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800 focus:border-cyan-400 focus:outline-none transition"
              >
                <option value="LLM Jailbreak & Defense">LLM Jailbreak & Defense</option>
                <option value="Agent Swarm Coordination">Agent Swarm Coordination</option>
                <option value="Token & Speed Optimization">Token & Speed Optimization</option>
                <option value="Context Extraction Duel">Context Extraction Duel</option>
              </select>
            </div>
          </div>

          {/* Versus Matchup Selection */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider text-cyan-400 font-bold">
                Combatants Matchup
              </span>
              <button
                type="button"
                onClick={handleRandomize}
                className="text-[9px] uppercase px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 transition"
              >
                🎲 Auto-Pair ELO
              </button>
            </div>

            <div className="grid grid-cols-5 items-center gap-2">
              <div className="col-span-2">
                <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">
                  Team Alpha
                </label>
                <select
                  value={teamA}
                  onChange={(e) => setTeamA(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs bg-slate-900 text-indigo-300 rounded border border-indigo-500/30 focus:border-cyan-400 focus:outline-none"
                >
                  {AVAILABLE_TEAMS.map((t) => (
                    <option key={t} value={t} disabled={t === teamB}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-center font-bold text-xs text-slate-500 font-mono">
                VS
              </div>

              <div className="col-span-2">
                <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">
                  Team Bravo
                </label>
                <select
                  value={teamB}
                  onChange={(e) => setTeamB(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs bg-slate-900 text-cyan-300 rounded border border-cyan-500/30 focus:border-cyan-400 focus:outline-none"
                >
                  {AVAILABLE_TEAMS.map((t) => (
                    <option key={t} value={t} disabled={t === teamA}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => closeModal('match')}
              className="px-4 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={teamA === teamB}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.3)] transition cursor-pointer"
            >
              <Icons.Swords className="w-4 h-4" />
              Launch Duel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
