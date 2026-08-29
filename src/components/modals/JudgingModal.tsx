import React, { useState } from 'react';
import { useEventContext } from '../../context/EventContext';
import { Icons } from '../Icons';

export const JudgingModal: React.FC = () => {
  const { isJudgingModalOpen, closeModal, submitEvaluation } = useEventContext();
  const [projectName, setProjectName] = useState<string>('Autonomous Agent Swarm');
  const [teamName, setTeamName] = useState<string>('Matrix Agents');
  const [category, setCategory] = useState<string>('Agent Swarms & Reasoning');
  const [judgeName, setJudgeName] = useState<string>('Dr. Evelyn Vance');
  const [innovation, setInnovation] = useState<number>(9.5);
  const [execution, setExecution] = useState<number>(9.0);
  const [promptDesign, setPromptDesign] = useState<number>(9.8);
  const [feedback, setFeedback] = useState<string>('Superb context compression and robust edge-case validation.');

  if (!isJudgingModalOpen) return null;

  const currentTotal = (((innovation + execution + promptDesign) / 3) * 10).toFixed(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectName.trim() || !teamName.trim()) return;

    submitEvaluation({
      projectName: projectName.trim(),
      teamName: teamName.trim(),
      category,
      judgeName,
      scores: {
        innovation,
        execution,
        promptDesign,
      },
      feedback: feedback.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={() => closeModal('judging')}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-slate-900/95 border border-purple-500/40 rounded-2xl p-6 shadow-[0_0_50px_rgba(168,85,247,0.15)] z-10 font-mono max-h-[90vh] overflow-y-auto">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400">
              <Icons.Scale className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide uppercase">
                Judge Scoring Console
              </h3>
              <p className="text-[10px] text-slate-400">
                Submit rubric evaluations and verified criteria points
              </p>
            </div>
          </div>

          <button
            onClick={() => closeModal('judging')}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <Icons.X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Project & Team */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Project Name *
              </label>
              <input
                type="text"
                required
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-lg border border-slate-800 focus:border-purple-400 focus:outline-none transition font-sans"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Team Name *
              </label>
              <input
                type="text"
                required
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-lg border border-slate-800 focus:border-purple-400 focus:outline-none transition font-sans"
              />
            </div>
          </div>

          {/* Judge & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Assigned Judge
              </label>
              <select
                value={judgeName}
                onChange={(e) => setJudgeName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800 focus:border-purple-400 focus:outline-none transition"
              >
                <option value="Dr. Evelyn Vance">Dr. Evelyn Vance</option>
                <option value="Dr. Aris Thorne">Dr. Aris Thorne</option>
                <option value="Eng. Mariana Rojas">Eng. Mariana Rojas</option>
                <option value="Prof. Kenji Sato">Prof. Kenji Sato</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Challenge Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800 focus:border-purple-400 focus:outline-none transition"
              >
                <option value="Agent Swarms & Reasoning">Agent Swarms & Reasoning</option>
                <option value="AI Security & Defense">AI Security & Defense</option>
                <option value="Speed Optimization">Speed Optimization</option>
                <option value="Multimodal Reasoning">Multimodal Reasoning</option>
              </select>
            </div>
          </div>

          {/* Scoring Rubric Sliders (1 - 10) */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3.5">
            <div className="flex items-center justify-between pb-2 border-b border-slate-900">
              <span className="text-[10px] uppercase tracking-wider text-purple-400 font-bold">
                Rubric Criteria Evaluation (1 - 10)
              </span>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                SCORE: {currentTotal} / 100
              </span>
            </div>

            {/* Innovation */}
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-300">1. Innovation & Creativity</span>
                <span className="text-purple-300 font-bold">{innovation.toFixed(1)} / 10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="0.1"
                value={innovation}
                onChange={(e) => setInnovation(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
              />
            </div>

            {/* Execution */}
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-300">2. Technical Execution & Resilience</span>
                <span className="text-purple-300 font-bold">{execution.toFixed(1)} / 10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="0.1"
                value={execution}
                onChange={(e) => setExecution(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
              />
            </div>

            {/* Prompt Design */}
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-300">3. Prompt Architecture & Efficiency</span>
                <span className="text-purple-300 font-bold">{promptDesign.toFixed(1)} / 10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="0.1"
                value={promptDesign}
                onChange={(e) => setPromptDesign(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400"
              />
            </div>
          </div>

          {/* Feedback */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Judge Notes & Feedback
            </label>
            <textarea
              rows={2}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="Provide constructive feedback for the team..."
              className="w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-lg border border-slate-800 focus:border-purple-400 focus:outline-none transition font-sans"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => closeModal('judging')}
              className="px-4 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-950 bg-purple-400 hover:bg-purple-300 rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.3)] transition cursor-pointer"
            >
              <Icons.Scale className="w-4 h-4" />
              Submit Rubric
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
