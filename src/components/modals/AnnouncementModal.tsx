import React, { useState, useEffect } from 'react';
import { useEventContext } from '../../context/EventContext';
import { Icons } from '../Icons';
import { validateAnnouncement, sanitizeInput } from '../../utils/validation';

export const AnnouncementModal: React.FC = () => {
  const { isAnnouncementModalOpen, closeModal, createAnnouncement } = useEventContext();
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [priority, setPriority] = useState<'normal' | 'high' | 'urgent'>('high');
  const [target, setTarget] = useState<'all' | 'teams' | 'judges'>('all');
  const [errors, setErrors] = useState<{ title?: string; message?: string }>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isAnnouncementModalOpen) {
        closeModal('announcement');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnnouncementModalOpen, closeModal]);

  if (!isAnnouncementModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateAnnouncement(title, message);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    createAnnouncement({
      title: sanitizeInput(title),
      message: sanitizeInput(message),
      priority,
      target,
    });

    setTitle('');
    setMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="announcement-modal-title">
      {/* Backdrop */}
      <div
        onClick={() => closeModal('announcement')}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-slate-900/95 border border-amber-500/40 rounded-2xl p-6 shadow-[0_0_50px_rgba(245,158,11,0.15)] z-10 font-mono">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Icons.Megaphone className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 id="announcement-modal-title" className="text-sm font-bold text-white tracking-wide uppercase">
                Dispatch Global Broadcast
              </h3>
              <p className="text-[10px] text-slate-400">
                Push live alerts to participant screens and terminals
              </p>
            </div>
          </div>

          <button
            onClick={() => closeModal('announcement')}
            type="button"
            aria-label="Close broadcast modal"
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <Icons.X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Title */}
          <div>
            <label htmlFor="announcement-title-input" className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Announcement Title <span className="text-rose-400" aria-hidden="true">*</span>
            </label>
            <input
              id="announcement-title-input"
              type="text"
              required
              aria-required="true"
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? 'announcement-title-error' : undefined}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors(prev => ({ ...prev, title: undefined }));
              }}
              placeholder="e.g. Round 4 Matchmaking Arena Open"
              className={`w-full px-3.5 py-2 text-xs bg-slate-950 text-white rounded-lg border transition font-sans focus:outline-none focus:ring-1 ${
                errors.title
                  ? 'border-rose-500 focus:border-rose-400 focus:ring-rose-500'
                  : 'border-slate-800 focus:border-amber-400 focus:ring-amber-400'
              }`}
            />
            {errors.title && (
              <p id="announcement-title-error" role="alert" className="text-[11px] text-rose-400 mt-1 font-sans">
                {errors.title}
              </p>
            )}
          </div>

          {/* Target Audience & Priority */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="announcement-target-select" className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Target Audience
              </label>
              <select
                id="announcement-target-select"
                value={target}
                onChange={(e) => setTarget(e.target.value as 'all' | 'teams' | 'judges')}
                className="w-full px-3 py-2 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 focus:outline-none transition"
              >
                <option value="all">All Screens & Users</option>
                <option value="teams">Hacker Teams Only</option>
                <option value="judges">Judging Panel Only</option>
              </select>
            </div>

            <div>
              <label htmlFor="announcement-priority-select" className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Priority Level
              </label>
              <select
                id="announcement-priority-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'normal' | 'high' | 'urgent')}
                className="w-full px-3 py-2 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 focus:outline-none transition"
              >
                <option value="normal">Normal (Info Banner)</option>
                <option value="high">High (Telemetry Push)</option>
                <option value="urgent">Urgent (Audio & Modal Alert)</option>
              </select>
            </div>
          </div>

          {/* Message Content */}
          <div>
            <label htmlFor="announcement-message-input" className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Broadcast Message <span className="text-rose-400" aria-hidden="true">*</span>
            </label>
            <textarea
              id="announcement-message-input"
              required
              aria-required="true"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'announcement-message-error' : undefined}
              rows={3}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors(prev => ({ ...prev, message: undefined }));
              }}
              placeholder="Enter announcement instructions for terminals..."
              className={`w-full px-3.5 py-2 text-xs bg-slate-950 text-white rounded-lg border transition font-sans focus:outline-none focus:ring-1 ${
                errors.message
                  ? 'border-rose-500 focus:border-rose-400 focus:ring-rose-500'
                  : 'border-slate-800 focus:border-amber-400 focus:ring-amber-400'
              }`}
            />
            {errors.message && (
              <p id="announcement-message-error" role="alert" className="text-[11px] text-rose-400 mt-1 font-sans">
                {errors.message}
              </p>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => closeModal('announcement')}
              className="px-4 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition focus:outline-none focus:ring-2 focus:ring-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-[0_0_15px_rgba(245,158,11,0.3)] transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-300"
            >
              <Icons.Megaphone className="w-4 h-4" aria-hidden="true" />
              Transmit Alert
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

