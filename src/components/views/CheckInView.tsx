import React, { useState } from 'react';
import { useEventContext } from '../../context/EventContext';
import { Icons } from '../Icons';

export const CheckInView: React.FC = () => {
  const { participants, checkInParticipant, openModal } = useEventContext();
  const [stationName, setStationName] = useState('Station 02 FastTrack NFC');
  const [isScanning, setIsScanning] = useState(false);

  const pendingList = participants.filter((p) => p.status === 'pending');
  const verifiedList = participants.filter((p) => p.status === 'checked_in');

  const handleInstantScan = () => {
    if (pendingList.length === 0) return;
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      checkInParticipant(pendingList[0].id, undefined, stationName);
    }, 700);
  };

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full font-mono">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded">
              GATE SCANNER STATION
            </span>
            <span className="text-xs text-slate-500">GATE.NFC.v4</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            FastTrack NFC & QR Accreditation
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Real-time optical scanner terminal for attendee badge provisioning and turnstile verification.
          </p>
        </div>

        <button
          onClick={() => openModal('checkin')}
          type="button"
          aria-label="Open manual accreditation check-in modal"
          className="flex items-center gap-2 px-4 py-2 text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.3)] transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-300"
        >
          <Icons.QrCode className="w-4 h-4" aria-hidden="true" />
          Open Manual Scanner
        </button>
      </div>

      {/* Main Scanner Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Live Scanner Console */}
        <section aria-label="Live Scanner Console" className="lg:col-span-6 bg-slate-900/90 rounded-2xl border border-slate-800 p-6 flex flex-col justify-between shadow-lg">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" aria-hidden="true" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                  Optical Reader: {stationName}
                </h3>
              </div>
              <span className="text-[10px] text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30" role="status">
                READY
              </span>
            </div>

            {/* Simulated Holographic Scanner Visual */}
            <div
              role="region"
              aria-label="Holographic optical sensor target"
              className="relative overflow-hidden h-48 rounded-xl bg-slate-950 border border-emerald-500/30 flex flex-col items-center justify-center p-6 text-center group"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent pointer-events-none" aria-hidden="true" />
              
              {/* Animated Laser Scanline */}
              <div className={`absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#34d399] transition-all duration-700 ${isScanning ? 'top-3/4 animate-bounce' : 'top-1/2'}`} aria-hidden="true" />

              <div className="p-3 rounded-xl bg-slate-900 border border-emerald-500/40 text-emerald-400 mb-3 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                <Icons.QrCode className={`w-8 h-8 ${isScanning ? 'scale-110 animate-pulse' : ''}`} aria-hidden="true" />
              </div>

              <div className="text-xs font-bold text-white uppercase tracking-wider" aria-live="polite">
                {isScanning ? 'AUTHENTICATING RFID SIGNAL...' : 'HOLD BADGE OR QR OVER SENSOR'}
              </div>
              <p className="text-[10px] text-slate-500 mt-1 font-sans">
                Station auto-syncs credential key with main attendee registry in 14ms
              </p>
            </div>

            {/* Station Selector */}
            <div className="mt-4">
              <label htmlFor="active-gate-channel-select" className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                Active Gate Channel
              </label>
              <select
                id="active-gate-channel-select"
                value={stationName}
                onChange={(e) => setStationName(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-950 text-slate-200 rounded-lg border border-slate-800 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 focus:outline-none"
              >
                <option value="Station 01 Main Terminal">Station 01 Main Terminal</option>
                <option value="Station 02 FastTrack NFC">Station 02 FastTrack NFC</option>
                <option value="North Turnstile QR">North Turnstile QR</option>
                <option value="VIP / Mentor Gate">VIP / Mentor Gate</option>
              </select>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
            <div className="text-[11px] text-slate-400" aria-live="polite">
              Queue: <span className="text-amber-400 font-bold">{pendingList.length}</span> pending
            </div>
            <button
              onClick={handleInstantScan}
              type="button"
              disabled={pendingList.length === 0 || isScanning}
              aria-disabled={pendingList.length === 0 || isScanning}
              aria-label="Simulate fast check-in for next attendee in queue"
              className="px-5 py-2 text-xs font-bold uppercase bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 text-slate-950 rounded-lg shadow-[0_0_20px_rgba(16,185,129,0.3)] transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-300"
            >
              {isScanning ? 'Verifying...' : 'Simulate Attendee Scan'}
            </button>
          </div>
        </section>

        {/* Right: Verified Attendees List */}
        <section aria-label="Recent Station Accreditations" className="lg:col-span-6 bg-slate-900/90 rounded-2xl border border-slate-800 p-6 flex flex-col shadow-lg">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Recent Station Accreditations ({verifiedList.length})
            </h3>
            <span className="text-[10px] text-slate-400">22 scans/min velocity</span>
          </div>

          <div className="flex-1 overflow-y-auto max-h-[380px] space-y-2.5 pr-1" role="feed" aria-label="Verified Attendees Feed">
            {verifiedList.map((item) => (
              <article
                key={item.id}
                className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between"
                aria-label={`Verified attendee ${item.name}`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-400">
                    <Icons.CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">{item.name}</h4>
                    <span className="text-[10px] text-slate-400">
                      Team: <span className="text-indigo-300">{item.team}</span> <span aria-hidden="true">•</span> {item.role}
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-500/30 block mb-0.5">
                    {item.badgeId || 'NFC-PASS'}
                  </span>
                  <span className="text-[9px] text-slate-500">
                    {item.checkInTime || 'Just now'}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
