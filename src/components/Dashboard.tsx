import React from 'react';
import { StatCards } from './StatCards';
import { QuickActions } from './QuickActions';
import { ActivityFeed } from './ActivityFeed';
import { ArenaStatusWidget } from './ArenaStatusWidget';
import { Icons } from './Icons';

export const Dashboard: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 p-6 lg:p-8 max-w-7xl mx-auto w-full">
      {/* 1. Clean Telemetry Mission Banner */}
      <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-sm">
        {/* Subtle Top Metadata Bar */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-3 mb-4 border-b border-slate-800/70">
          <div className="flex items-center gap-3">
            <span className="text-slate-300 font-medium">19.4326° N, 99.1332° W</span>
            <span className="text-slate-700">|</span>
            <span className="text-slate-400">Freq: 5.8 GHz</span>
            <span className="text-slate-700">|</span>
            <span className="text-slate-400">Protocol EF.SEC-04</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-emerald-400 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Telemetry Nominal</span>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-indigo-400 font-semibold uppercase tracking-wider">
                PromptWars × AbhiyantriX 2026
              </span>
              <span className="text-slate-600 font-mono">•</span>
              <span className="text-xs font-mono text-slate-400">
                Live Duel Stage & Scoring
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-mono">
              Mission Control & Telemetry Overview
            </h2>

            <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
              Unified real-time management for participant check-ins, autonomous prompt engineering battles, and judge rubric evaluations.
            </p>
          </div>

          {/* Clean Status Group */}
          <div className="flex items-center gap-4 self-start lg:self-auto bg-slate-950/80 border border-slate-800 rounded-xl px-5 py-3 font-mono">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                Global Status
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-xs font-bold text-white tracking-wide">
                  Executing Live
                </span>
              </div>
            </div>

            <div className="h-7 w-px bg-slate-800" />

            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                GPU Inference
              </span>
              <span className="text-xs font-bold text-slate-200 mt-0.5">
                100% Online
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Key Metrics Grid */}
      <section aria-label="Key Metrics">
        <StatCards />
      </section>

      {/* 3. Quick Actions Bar */}
      <section aria-label="Quick Actions">
        <QuickActions />
      </section>

      {/* 4. Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Activity Timeline */}
        <section className="lg:col-span-7 xl:col-span-8 flex flex-col h-full" aria-label="Activity Feed">
          <ActivityFeed />
        </section>

        {/* Right: Arenas Radar & Node Telemetry */}
        <section className="lg:col-span-5 xl:col-span-4 flex flex-col gap-6" aria-label="Arenas and Telemetry">
          {/* PromptWars Arenas Widget */}
          <ArenaStatusWidget />

          {/* Infrastructure Health Card */}
          <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 shadow-sm font-mono">
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-800/70 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-300">
                  <Icons.Cpu className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                    Infrastructure & Cluster
                  </h3>
                  <p className="text-[11px] text-slate-400 font-sans">Compute nodes and validation pods</p>
                </div>
              </div>
              <span className="text-[10px] font-semibold text-slate-300 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                99.98% SLA
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60">
                <span className="text-slate-400">GPU Inference Nodes:</span>
                <span className="text-slate-200 font-semibold">12 / 12 Active</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60">
                <span className="text-slate-400">Token Ingestion Rate:</span>
                <span className="text-slate-200 font-semibold">842.5k tpm</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60">
                <span className="text-slate-400">NFC Scanner Stations:</span>
                <span className="text-slate-200 font-semibold">6 Connected</span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/60">
                <span className="text-slate-400">Pending Rubric Queues:</span>
                <span className="text-slate-200 font-semibold">38 in queue</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
