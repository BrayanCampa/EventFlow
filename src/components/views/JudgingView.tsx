import React from 'react';
import { useEventContext } from '../../context/EventContext';
import { Icons } from '../Icons';

export const JudgingView: React.FC = () => {
  const { evaluations, openModal } = useEventContext();

  const totalScoreSum = evaluations.reduce((acc, curr) => acc + curr.totalScore, 0);
  const avgScore = evaluations.length > 0 ? (totalScoreSum / evaluations.length).toFixed(1) : '88.4';

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full font-mono">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold text-purple-400 bg-purple-950/60 border border-purple-500/30 px-2 py-0.5 rounded">
              JUDGING & RUBRIC SCORING
            </span>
            <span className="text-xs text-slate-500">EVAL.v2</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Project Rubrics & Live Scoring Panel
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Evaluate prompt architecture, technical execution resilience, and innovation across submitted hackathon projects.
          </p>
        </div>

        <button
          onClick={() => openModal('judging')}
          type="button"
          aria-label="Open rubric evaluation console to score project"
          className="flex items-center gap-2 px-4 py-2 text-xs font-bold bg-purple-500 hover:bg-purple-400 text-slate-950 rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.3)] transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-300"
        >
          <Icons.Scale className="w-4 h-4" aria-hidden="true" />
          Score New Project
        </button>
      </div>

      {/* Metrics Summary */}
      <section aria-label="Judging Statistics Summary" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">TOTAL RUBRICS LOGGED</span>
            <div className="text-2xl font-black text-white mt-0.5">{evaluations.length}</div>
          </div>
          <div className="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400">
            <Icons.Scale className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">AVERAGE BENCHMARK SCORE</span>
            <div className="text-2xl font-black text-emerald-400 mt-0.5">{avgScore} / 100</div>
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Icons.CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">ACTIVE JUDGES IN SESSION</span>
            <div className="text-2xl font-black text-cyan-400 mt-0.5">16 Judges</div>
          </div>
          <div className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Icons.Users className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Project Evaluations Grid */}
      <section aria-label="Project Rubric Evaluations" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" role="feed">
        {evaluations.map((item) => (
          <article
            key={item.id}
            className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-purple-500/40 transition-all flex flex-col justify-between shadow-lg"
            aria-label={`Evaluation for project ${item.projectName} by ${item.judgeName}`}
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-500/30">
                  {item.category}
                </span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/40 shadow-[0_0_8px_rgba(16,185,129,0.2)]">
                  {item.totalScore} / 100
                </span>
              </div>

              <h3 className="text-sm font-bold text-white font-mono mt-1 mb-0.5">
                {item.projectName}
              </h3>
              <p className="text-xs text-indigo-300 font-mono mb-3">
                Team: {item.teamName}
              </p>

              {/* Rubric Breakdown Bars */}
              <div className="space-y-2 p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 text-[10px]" aria-label="Score criteria breakdown">
                <div className="flex justify-between">
                  <span className="text-slate-400">Innovation:</span>
                  <span className="text-slate-200 font-bold">{item.scores.innovation} / 10</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Execution:</span>
                  <span className="text-slate-200 font-bold">{item.scores.execution} / 10</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Prompt Design:</span>
                  <span className="text-slate-200 font-bold">{item.scores.promptDesign} / 10</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 italic font-sans mt-3 line-clamp-2 leading-relaxed">
                "{item.feedback}"
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 text-[10px] text-slate-400 flex justify-between">
              <span>Judge: <strong className="text-slate-200">{item.judgeName}</strong></span>
              <span className="text-slate-500">{item.timestamp}</span>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};
