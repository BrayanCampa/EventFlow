import React, { useState, useEffect } from 'react';
import { useEventContext } from '../../context/EventContext';
import { Icons } from '../Icons';
import { sanitizeInput } from '../../utils/validation';

export const CheckInModal: React.FC = () => {
  const { isCheckInModalOpen, closeModal, participants, checkInParticipant } = useEventContext();
  const [selectedId, setSelectedId] = useState<string>('');
  const [station, setStation] = useState<string>('Station 02 FastTrack NFC');
  const [badgeId, setBadgeId] = useState<string>(`NFC-${Math.floor(1000 + Math.random() * 9000)}`);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCheckInModalOpen) {
        closeModal('checkin');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCheckInModalOpen, closeModal]);

  if (!isCheckInModalOpen) return null;

  const pendingParticipants = participants.filter(p => p.status === 'pending');
  const activeSelection = selectedId || (pendingParticipants.length > 0 ? pendingParticipants[0].id : '');

  const handleSimulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setBadgeId(`NFC-${Math.floor(1000 + Math.random() * 9000)}`);
      setError(null);
    }, 600);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSelection) {
      setError('Please select a participant to verify.');
      return;
    }

    setError(null);
    checkInParticipant(activeSelection, sanitizeInput(badgeId), sanitizeInput(station));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="checkin-modal-title">
      {/* Backdrop */}
      <div
        onClick={() => closeModal('checkin')}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        aria-hidden="true"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-slate-900/95 border border-emerald-500/40 rounded-2xl p-6 shadow-[0_0_50px_rgba(16,185,129,0.15)] z-10 font-mono">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Icons.QrCode className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h3 id="checkin-modal-title" className="text-sm font-bold text-white tracking-wide uppercase">
                FastTrack Access & Check-In
              </h3>
              <p className="text-[10px] text-slate-400">
                RFID Badge provisioning and turnstile verification
              </p>
            </div>
          </div>

          <button
            onClick={() => closeModal('checkin')}
            type="button"
            aria-label="Close check-in modal"
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <Icons.X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Scanner Simulation Box */}
          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-950/60 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <Icons.QrCode className={`w-6 h-6 ${isScanning ? 'animate-spin' : ''}`} aria-hidden="true" />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block font-bold">
                  NFC Badge Key
                </span>
                <span className="text-sm font-bold text-emerald-400" aria-live="polite">
                  {badgeId}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSimulateScan}
              aria-label="Simulate RFID hardware scan"
              className="px-3 py-1.5 text-[10px] font-bold uppercase bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 rounded-lg transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              {isScanning ? 'Scanning...' : 'Simulate Scan'}
            </button>
          </div>

          {/* Pending Attendee Select */}
          <div>
            <label htmlFor="checkin-participant-select" className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Select Queued Participant <span className="text-rose-400" aria-hidden="true">*</span>
            </label>
            {pendingParticipants.length > 0 ? (
              <select
                id="checkin-participant-select"
                value={activeSelection}
                onChange={(e) => {
                  setSelectedId(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full px-3.5 py-2 text-xs bg-slate-950 text-white rounded-lg border border-slate-800 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 focus:outline-none transition"
              >
                {pendingParticipants.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — Team: {p.team} ({p.role})
                  </option>
                ))}
              </select>
            ) : (
              <div role="status" className="p-3 bg-slate-950 text-emerald-400 text-xs rounded-lg border border-emerald-500/30">
                All registered attendees are currently verified!
              </div>
            )}
            {error && (
              <p role="alert" className="text-[11px] text-rose-400 mt-1 font-sans">
                {error}
              </p>
            )}
          </div>

          {/* Check-in Station Selection */}
          <div>
            <label htmlFor="checkin-station-select" className="block text-[10px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
              Access Gate / Station
            </label>
            <select
              id="checkin-station-select"
              value={station}
              onChange={(e) => setStation(e.target.value)}
              className="w-full px-3.5 py-2 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 focus:outline-none transition"
            >
              <option value="Station 01 Main Terminal">Station 01 Main Terminal</option>
              <option value="Station 02 FastTrack NFC">Station 02 FastTrack NFC</option>
              <option value="North Turnstile QR">North Turnstile QR</option>
              <option value="VIP / Mentor Gate">VIP / Mentor Gate</option>
            </select>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => closeModal('checkin')}
              className="px-4 py-2 text-xs text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition focus:outline-none focus:ring-2 focus:ring-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={pendingParticipants.length === 0}
              aria-disabled={pendingParticipants.length === 0}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.3)] transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-300"
            >
              <Icons.CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              Authorize Check-in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
