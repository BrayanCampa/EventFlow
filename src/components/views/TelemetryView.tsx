import React from 'react';
import { useEventContext } from '../../context/EventContext';
import { Icons } from '../Icons';

export const TelemetryView: React.FC = () => {
  const { activities, clearActivities, addToast } = useEventContext();

  const handleExport = () => {
    const dataStr = JSON.stringify(activities, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `eventflow_telemetry_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    addToast('Telemetry Exported', 'Downloaded raw JSON event stream logs.', 'success');
  };

  return (
    <div className="flex flex-col gap-6 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full font-mono">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-2 py-0.5 rounded">
              SYSTEM TELEMETRY AUDITOR
            </span>
            <span className="text-xs text-slate-500">SYS.LOGS.v2</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white">
            Audit Logs & Infrastructure Health
          </h2>
          <p className="text-xs text-slate-400 font-sans mt-0.5">
            Diagnostic console and historical event log stream for the EventFlow central bus.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExport}
            type="button"
            aria-label="Export raw telemetry logs as JSON file"
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.3)] transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-300"
          >
            <Icons.Zap className="w-4 h-4" aria-hidden="true" />
            Export JSON Logs
          </button>
          <button
            onClick={clearActivities}
            type="button"
            aria-label="Flush all telemetry activity logs"
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold bg-slate-800 hover:bg-rose-950 text-rose-300 border border-rose-800/40 rounded-lg transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-400"
          >
            <Icons.Trash2 className="w-4 h-4" aria-hidden="true" />
            Flush Logs
          </button>
        </div>
      </div>

      {/* Cluster Nodes Grid */}
      <section aria-label="Compute Cluster Nodes Status" className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { node: 'CORE-EF-01', type: 'Event Ingestion', load: '38%', status: 'ONLINE', ping: '11ms' },
          { node: 'GPU-INFER-02', type: 'LLM Evaluator', load: '74%', status: 'ONLINE', ping: '14ms' },
          { node: 'AUTH-GATE-03', type: 'NFC Turnstiles', load: '22%', status: 'ONLINE', ping: '8ms' },
          { node: 'SYNC-DB-04', type: 'State Replication', load: '18%', status: 'ONLINE', ping: '12ms' },
        ].map((node, i) => (
          <div key={i} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2" role="region" aria-label={`Node ${node.node}`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white">{node.node}</span>
              <span className="text-[9px] font-bold text-emerald-400 bg-emerald-950 px-1.5 py-0.2 rounded border border-emerald-500/30">
                {node.status}
              </span>
            </div>
            <div className="text-[10px] text-slate-400">{node.type}</div>
            <div className="flex justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-800">
              <span>Load: <strong className="text-slate-200">{node.load}</strong></span>
              <span>Ping: <strong className="text-cyan-400">{node.ping}</strong></span>
            </div>
          </div>
        ))}
      </section>

      {/* Raw Event Stream Table */}
      <section aria-label="Raw Event Stream Log Section" className="bg-slate-900/90 rounded-2xl border border-slate-800 p-5 shadow-lg">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4 pb-2 border-b border-slate-800">
          Raw Event Stream Logs ({activities.length} Recorded Entries)
        </h3>

        <div className="overflow-x-auto max-h-[480px]">
          <table className="w-full text-left text-xs" aria-label="Event telemetry stream table">
            <thead className="bg-slate-950 text-[10px] uppercase text-slate-400 sticky top-0">
              <tr>
                <th scope="col" className="py-2.5 px-3">Event ID</th>
                <th scope="col" className="py-2.5 px-3">Category</th>
                <th scope="col" className="py-2.5 px-3">Headline</th>
                <th scope="col" className="py-2.5 px-3">Description</th>
                <th scope="col" className="py-2.5 px-3 text-right">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {activities.map((act) => (
                <tr key={act.id} className="hover:bg-slate-950/60 transition text-xs font-mono">
                  <td className="py-2.5 px-3 text-slate-500 text-[10px]">{act.id.slice(0, 12)}</td>
                  <td className="py-2.5 px-3">
                    <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-300">
                      {act.category}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-bold text-slate-200">{act.title}</td>
                  <td className="py-2.5 px-3 text-slate-400 font-sans text-xs">{act.description}</td>
                  <td className="py-2.5 px-3 text-right text-[10px] text-slate-500">{act.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
