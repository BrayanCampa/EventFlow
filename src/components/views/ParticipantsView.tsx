import React, { useState } from 'react';
import { useEventContext } from '../../context/EventContext';
import { Icons } from '../Icons';
import type { Participant } from '../../types/dashboard';

export const ParticipantsView: React.FC = () => {
  const { participants, checkInParticipant, addParticipant, openModal } = useEventContext();
  const [filter, setFilter] = useState<'all' | 'checked_in' | 'pending'>('all');
  const [search, setSearch] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);

  // New Participant Form
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newTeam, setNewTeam] = useState('Quantum Pulse');
  const [newRole, setNewRole] = useState<Participant['role']>('Prompt Engineer');

  const filtered = participants.filter((p) => {
    const matchesFilter = filter === 'all' || p.status === filter;
    const matchesSearch =
      search === '' ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.email.toLowerCase().includes(search.toLowerCase()) ||
      p.team.toLowerCase().includes(search.toLowerCase()) ||
      p.role.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const checkedInCount = participants.filter((p) => p.status === 'checked_in').length;
  const pendingCount = participants.length - checkedInCount;

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;

    addParticipant({
      name: newName.trim(),
      email: newEmail.trim(),
      team: newTeam,
      role: newRole,
    });

    setNewName('');
    setNewEmail('');
    setIsAddOpen(false);
  };

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full font-mono">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900/80 border border-slate-800/90 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-2 py-0.5 rounded">
              DIRECTORY REGISTRY
            </span>
            <span className="text-xs text-slate-500">SYS.USERS</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Participants & Teams Roster
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Manage hacker credentials, badge assignments, and station check-ins.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAddOpen(prev => !prev)}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.3)] transition cursor-pointer"
          >
            <Icons.Users className="w-4 h-4" />
            Add Attendee
          </button>
          <button
            onClick={() => openModal('checkin')}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.3)] transition cursor-pointer"
          >
            <Icons.QrCode className="w-4 h-4" />
            Fast Scanner
          </button>
        </div>
      </div>

      {/* Metric Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">TOTAL REGISTERED</span>
            <div className="text-2xl font-black text-white mt-0.5">{participants.length}</div>
          </div>
          <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
            <Icons.Users className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">CHECKED IN (ACTIVE)</span>
            <div className="text-2xl font-black text-emerald-400 mt-0.5">{checkedInCount}</div>
          </div>
          <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <Icons.CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">QUEUED / PENDING</span>
            <div className="text-2xl font-black text-amber-400 mt-0.5">{pendingCount}</div>
          </div>
          <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Icons.Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Add Attendee Inline Drawer */}
      {isAddOpen && (
        <form
          onSubmit={handleAddSubmit}
          className="p-5 rounded-2xl bg-slate-900/95 border border-cyan-500/40 shadow-xl space-y-4"
        >
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              Register New Attendee
            </h3>
            <button
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="text-slate-400 hover:text-white"
            >
              <Icons.X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-[10px] text-slate-400 uppercase font-bold mb-1">Full Name</label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Sarah Connor"
                className="w-full px-3 py-1.5 text-xs bg-slate-950 text-white rounded-lg border border-slate-800 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 uppercase font-bold mb-1">Email Address</label>
              <input
                type="email"
                required
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="sarah@cyber.ai"
                className="w-full px-3 py-1.5 text-xs bg-slate-950 text-white rounded-lg border border-slate-800 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 uppercase font-bold mb-1">Hacker Team</label>
              <select
                value={newTeam}
                onChange={(e) => setNewTeam(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800 focus:border-cyan-400 focus:outline-none"
              >
                <option value="Quantum Pulse">Quantum Pulse</option>
                <option value="SynapseForge">SynapseForge</option>
                <option value="PromptShield">PromptShield</option>
                <option value="NeuroMatrix">NeuroMatrix</option>
                <option value="VectorOps">VectorOps</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 uppercase font-bold mb-1">Primary Role</label>
              <select
                value={newRole}
                onChange={(e) => setNewRole(e.target.value as Participant['role'])}
                className="w-full px-3 py-1.5 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800 focus:border-cyan-400 focus:outline-none"
              >
                <option value="Prompt Engineer">Prompt Engineer</option>
                <option value="AI Researcher">AI Researcher</option>
                <option value="Fullstack Dev">Fullstack Dev</option>
                <option value="Product Lead">Product Lead</option>
                <option value="ML Ops">ML Ops</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="px-3 py-1.5 text-xs text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg"
            >
              Save Attendee
            </button>
          </div>
        </form>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-slate-900/80 rounded-xl border border-slate-800">
        <div className="flex items-center gap-2">
          {(['all', 'checked_in', 'pending'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1 text-[10px] uppercase font-bold tracking-wider rounded-lg border transition ${
                filter === tab
                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50 shadow-[0_0_10px_rgba(6,182,212,0.15)]'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              {tab === 'all' ? 'All (Total)' : tab === 'checked_in' ? 'Verified' : 'Pending'}
            </button>
          ))}
        </div>

        <div className="relative max-w-xs w-full">
          <Icons.Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, team, role..."
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-950 text-slate-200 placeholder-slate-500 rounded-lg border border-slate-800 focus:border-cyan-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Participants Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/80 shadow-lg">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-950/80 text-[10px] uppercase text-slate-400 border-b border-slate-800">
            <tr>
              <th className="py-3 px-4">Attendee</th>
              <th className="py-3 px-4">Team</th>
              <th className="py-3 px-4">Specialization</th>
              <th className="py-3 px-4">Status & Access</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-sans">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-slate-950/50 transition">
                <td className="py-3 px-4 font-mono">
                  <div className="font-bold text-slate-100">{p.name}</div>
                  <div className="text-[10px] text-slate-500">{p.email}</div>
                </td>
                <td className="py-3 px-4 font-mono">
                  <span className="px-2 py-0.5 rounded bg-indigo-950/60 text-indigo-300 border border-indigo-500/30 text-[10px] font-bold">
                    {p.team}
                  </span>
                </td>
                <td className="py-3 px-4 font-mono text-slate-300 text-xs">
                  {p.role}
                </td>
                <td className="py-3 px-4 font-mono">
                  {p.status === 'checked_in' ? (
                    <div className="flex items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-500/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        CHECKED IN
                      </span>
                      {p.badgeId && (
                        <span className="text-[9px] text-slate-400 bg-slate-950 px-1.5 py-0.5 rounded border border-slate-800">
                          {p.badgeId}
                        </span>
                      )}
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded bg-amber-950/60 text-amber-300 border border-amber-500/30">
                      PENDING SCAN
                    </span>
                  )}
                </td>
                <td className="py-3 px-4 text-right font-mono">
                  {p.status === 'pending' ? (
                    <button
                      onClick={() => checkInParticipant(p.id)}
                      className="px-2.5 py-1 text-[10px] font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded border border-emerald-400/50 transition cursor-pointer"
                    >
                      Instant Check-in
                    </button>
                  ) : (
                    <span className="text-[10px] text-slate-500">
                      {p.checkInStation || 'Gate Verified'}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
