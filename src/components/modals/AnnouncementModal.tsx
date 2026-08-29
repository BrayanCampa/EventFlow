import React, { useState } from 'react';
import { useEventContext } from '../../context/EventContext';
import { Icons } from '../Icons';

export const AnnouncementModal: React.FC = () => {
  const { isAnnouncementModalOpen, closeModal, createAnnouncement } = useEventContext();
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [priority, setPriority] = useState<'normal' | 'high' | 'urgent'>('high');
  const [target, setTarget] = useState<'all' | 'teams' | 'judges'>('all');

  if (!isAnnouncementModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;

    createAnnouncement({
      title: title.trim(),
      message: message.trim(),
      priority,
      target,
    });

    setTitle('');
    setMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        onClick={() => closeModal('announcement')}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-slate-900/95 border border-amber-500/40 rounded-2xl p-6 shadow-[0_0_50px_rgba(245,158,11,0.15)] z-10 font-mono">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Icons.Megaphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-wide uppercase">
                Dispatch Global Broadcast
              </h3>
              <p className="text-[10px] text-slate-400">
                Push live alerts to participant screens and terminals
              </p>
            </div>
          </div>

          <button
            onClick={() => closeModal('announcement')}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
          >
            <Icons.X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Announcement Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Round 4 Matchmaking Arena Open"
              className="w-full px-3.5 py-2 text-xs bg-slate-950 text-white rounded-lg border border-slate-800 focus:border-amber-400 focus:outline-none transition font-sans"
            />
          </div>

          {/* Target Audience & Priority */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Target Audience
              </label>
              <select
                value={target}
                onChange={(e) => setTarget(e.target.value as 'all' | 'teams' | 'judges')}
                className="w-full px-3 py-2 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800 focus:border-amber-400 focus:outline-none transition"
              >
                <option value="all">All Screens & Users</option>
                <option value="teams">Hacker Teams Only</option>
                <option value="judges">Judging Panel Only</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                Priority Level
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as 'normal' | 'high' | 'urgent')}
                className="w-full px-3 py-2 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800 focus:border-amber-400 focus:outline-none transition"
              >
                <option value="normal">Normal (Info Banner)</option>
                <option value="high">High (Telemetry Push)</option>
                <option value="urgent">Urgent (Audio & Modal Alert)</option>
              </select>
            </div>
          </div>

          {/* Message Content */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Broadcast Message *
            </label>
            <textarea
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter announcement instructions for terminals..."
              className="w-full px-3.5 py-2 text-xs bg-slate-950 text-white rounded-lg border border-slate-800 focus:border-amber-400 focus:outline-none transition font-sans"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => closeModal('announcement')}
              className="px-4 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-[0_0_15px_rgba(245,158,11,0.3)] transition cursor-pointer"
            >
              <Icons.Megaphone className="w-4 h-4" />
              Transmit Alert
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
