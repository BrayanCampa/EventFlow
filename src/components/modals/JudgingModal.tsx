import React, { useState, useEffect } from 'react';
import { useEventContext } from '../../context/EventContext';
import { Icons } from '../Icons';
import { validateEvaluation, sanitizeInput } from '../../utils/validation';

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
  const [errors, setErrors] = useState<{
    projectName?: string;
    teamName?: string;
    innovation?: string;
    execution?: string;
    promptDesign?: string;
    feedback?: string;
  }>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isJudgingModalOpen) {
        closeModal('judging');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isJudgingModalOpen, closeModal]);

  if (!isJudgingModalOpen) return null;

  const currentTotal = (((innovation + execution + promptDesign) / 3) * 10).toFixed(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateEvaluation(projectName, teamName, innovation, execution, promptDesign, feedback);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    submitEvaluation({
      projectName: sanitizeInput(projectName),
      teamName: sanitizeInput(teamName),
      category: sanitizeInput(category),
      judgeName: sanitizeInput(judgeName),
      scores: {
        innovation,
        execution,
        promptDesign,
      },
      feedback: sanitizeInput(feedback),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="judging-modal-title">
      {/* Backdrop */}
      <div
        onClick={() => closeModal('judging')}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-slate-900/95 border border-purple-500/40 rounded-2xl p-6 shadow-[0_0_50px_rgba(168,85,247,0.15)] z-10 font-mono max-h-[90vh] overflow-y-auto">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400">
              <Icons.Scale className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 id="judging-modal-title" className="text-sm font-bold text-white tracking-wide uppercase">
                Judge Scoring Console
              </h3>
              <p className="text-[10px] text-slate-400">
                Submit rubric evaluations and verified criteria points
              </p>
            </div>
          </div>

          <button
            onClick={() => closeModal('judging')}
            type="button"
            aria-label="Close judging modal"
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            <Icons.X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Project & Team */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="judging-project-name" className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Project Name <span className="text-rose-400" aria-hidden="true">*</span>
              </label>
              <input
                id="judging-project-name"
                type="text"
                required
                aria-required="true"
                aria-invalid={!!errors.projectName}
                value={projectName}
                onChange={(e) => {
                  setProjectName(e.target.value);
                  if (errors.projectName) setErrors(prev => ({ ...prev, projectName: undefined }));
                }}
                className={`w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-lg border transition font-sans focus:outline-none focus:ring-1 ${
                  errors.projectName ? 'border-rose-500 focus:border-rose-400 focus:ring-rose-500' : 'border-slate-800 focus:border-purple-400 focus:ring-purple-400'
                }`}
              />
              {errors.projectName && (
                <p role="alert" className="text-[11px] text-rose-400 mt-1 font-sans">
                  {errors.projectName}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="judging-team-name" className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Team Name <span className="text-rose-400" aria-hidden="true">*</span>
              </label>
              <input
                id="judging-team-name"
                type="text"
                required
                aria-required="true"
                aria-invalid={!!errors.teamName}
                value={teamName}
                onChange={(e) => {
                  setTeamName(e.target.value);
                  if (errors.teamName) setErrors(prev => ({ ...prev, teamName: undefined }));
                }}
                className={`w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-lg border transition font-sans focus:outline-none focus:ring-1 ${
                  errors.teamName ? 'border-rose-500 focus:border-rose-400 focus:ring-rose-500' : 'border-slate-800 focus:border-purple-400 focus:ring-purple-400'
                }`}
              />
              {errors.teamName && (
                <p role="alert" className="text-[11px] text-rose-400 mt-1 font-sans">
                  {errors.teamName}
                </p>
              )}
            </div>
          </div>

          {/* Judge & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="judging-judge-select" className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Assigned Judge
              </label>
              <select
                id="judging-judge-select"
                value={judgeName}
                onChange={(e) => setJudgeName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 focus:outline-none transition"
              >
                <option value="Dr. Evelyn Vance">Dr. Evelyn Vance</option>
                <option value="Dr. Aris Thorne">Dr. Aris Thorne</option>
                <option value="Eng. Mariana Rojas">Eng. Mariana Rojas</option>
                <option value="Prof. Kenji Sato">Prof. Kenji Sato</option>
              </select>
            </div>

            <div>
              <label htmlFor="judging-category-select" className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Challenge Category
              </label>
              <select
                id="judging-category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 focus:outline-none transition"
              >
                <option value="Agent Swarms & Reasoning">Agent Swarms & Reasoning</option>
                <option value="AI Security & Defense">AI Security & Defense</option>
                <option value="Speed Optimization">Speed Optimization</option>
                <option value="Multimodal Reasoning">Multimodal Reasoning</option>
              </select>
            </div>
          </div>

          {/* Scoring Rubric Sliders (1 - 10) */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3.5" role="group" aria-labelledby="rubric-criteria-title">
            <div className="flex items-center justify-between pb-2 border-b border-slate-900">
              <span id="rubric-criteria-title" className="text-[10px] uppercase tracking-wider text-purple-400 font-bold">
                Rubric Criteria Evaluation (1 - 10)
              </span>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/40 shadow-[0_0_10px_rgba(16,185,129,0.2)]" aria-live="polite">
                SCORE: {currentTotal} / 100
              </span>
            </div>

            {/* Innovation */}
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <label htmlFor="slider-innovation" className="text-slate-300">1. Innovation & Creativity</label>
                <span className="text-purple-300 font-bold">{innovation.toFixed(1)} / 10</span>
              </div>
              <input
                id="slider-innovation"
                type="range"
                min="1"
                max="10"
                step="0.1"
                value={innovation}
                aria-label="Innovation & Creativity Score"
                aria-valuemin={1}
                aria-valuemax={10}
                aria-valuenow={innovation}
                aria-valuetext={`${innovation.toFixed(1)} out of 10`}
                onChange={(e) => setInnovation(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div>

            {/* Execution */}
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <label htmlFor="slider-execution" className="text-slate-300">2. Technical Execution & Resilience</label>
                <span className="text-purple-300 font-bold">{execution.toFixed(1)} / 10</span>
              </div>
              <input
                id="slider-execution"
                type="range"
                min="1"
                max="10"
                step="0.1"
                value={execution}
                aria-label="Technical Execution & Resilience Score"
                aria-valuemin={1}
                aria-valuemax={10}
                aria-valuenow={execution}
                aria-valuetext={`${execution.toFixed(1)} out of 10`}
                onChange={(e) => setExecution(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div>

            {/* Prompt Design */}
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <label htmlFor="slider-prompt-design" className="text-slate-300">3. Prompt Architecture & Efficiency</label>
                <span className="text-purple-300 font-bold">{promptDesign.toFixed(1)} / 10</span>
              </div>
              <input
                id="slider-prompt-design"
                type="range"
                min="1"
                max="10"
                step="0.1"
                value={promptDesign}
                aria-label="Prompt Architecture & Efficiency Score"
                aria-valuemin={1}
                aria-valuemax={10}
                aria-valuenow={promptDesign}
                aria-valuetext={`${promptDesign.toFixed(1)} out of 10`}
                onChange={(e) => setPromptDesign(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400"
              />
            </div>
          </div>

          {/* Feedback */}
          <div>
            <label htmlFor="judging-feedback-input" className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Judge Notes & Feedback <span className="text-rose-400" aria-hidden="true">*</span>
            </label>
            <textarea
              id="judging-feedback-input"
              rows={2}
              required
              aria-required="true"
              aria-invalid={!!errors.feedback}
              value={feedback}
              onChange={(e) => {
                setFeedback(e.target.value);
                if (errors.feedback) setErrors(prev => ({ ...prev, feedback: undefined }));
              }}
              placeholder="Provide constructive feedback for the team..."
              className={`w-full px-3 py-2 text-xs bg-slate-950 text-white rounded-lg border transition font-sans focus:outline-none focus:ring-1 ${
                errors.feedback ? 'border-rose-500 focus:border-rose-400 focus:ring-rose-500' : 'border-slate-800 focus:border-purple-400 focus:ring-purple-400'
              }`}
            />
            {errors.feedback && (
              <p role="alert" className="text-[11px] text-rose-400 mt-1 font-sans">
                {errors.feedback}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => closeModal('judging')}
              className="px-4 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition focus:outline-none focus:ring-2 focus:ring-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-950 bg-purple-400 hover:bg-purple-300 rounded-lg shadow-[0_0_15px_rgba(168,85,247,0.3)] transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple-300"
            >
              <Icons.Scale className="w-4 h-4" aria-hidden="true" />
              Submit Rubric
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

