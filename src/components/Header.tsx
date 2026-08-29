import React from 'react';
import { useEventContext } from '../context/EventContext';
import { Icons } from './Icons';

interface HeaderProps {
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleSidebar }) => {
  const {
    isLive,
    toggleLive,
    searchQuery,
    setSearchQuery,
  } = useEventContext();

  return (
    <header role="banner" className="sticky top-0 z-30 w-full bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/60 px-6 py-3 transition-colors">
      <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
        {/* Left: Mobile Toggle & Brand / Breadcrumb */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden p-1.5 text-zinc-400 hover:text-white rounded-md hover:bg-zinc-900 transition focus:outline-none focus:ring-2 focus:ring-cyan-400"
            aria-label="Toggle navigation menu"
            aria-expanded="false"
          >
            <Icons.Menu className="w-5 h-5" aria-hidden="true" />
          </button>

          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm font-medium">
            <span className="text-white font-semibold tracking-tight">EventFlow</span>
            <span className="text-zinc-600" aria-hidden="true">/</span>
            <span className="text-zinc-400">Production</span>
          </nav>
        </div>

        {/* Center: Minimal Search Input (Linear / Vercel style) */}
        <div className="hidden md:flex items-center flex-1 max-w-sm mx-6" role="search">
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-500" aria-hidden="true">
              <Icons.Search className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
            <input
              id="global-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search anything..."
              aria-label="Search telemetry, participants, and events"
              className="w-full pl-8 pr-12 py-1.5 text-xs bg-zinc-900/60 text-zinc-200 placeholder-zinc-500 rounded-lg border border-zinc-800/80 focus:outline-none focus:border-zinc-600 focus:bg-zinc-900 focus:ring-1 focus:ring-cyan-500 transition-all font-sans"
            />
            <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none">
              <kbd className="text-[10px] font-mono text-zinc-500 bg-zinc-950 px-1 py-0.5 rounded border border-zinc-800" aria-hidden="true">
                ⌘K
              </kbd>
            </div>
          </div>
        </div>

        {/* Right Side: Clean Live Status & Profile Avatar */}
        <div className="flex items-center gap-3">
          {/* Subtle Live Toggle Pill */}
          <button
            onClick={toggleLive}
            type="button"
            aria-pressed={isLive}
            aria-label={isLive ? 'Pause real-time updates' : 'Resume real-time updates'}
            title={isLive ? 'Live updates active' : 'Updates paused'}
            className="flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800/80 transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-cyan-400"
          >
            <span
              className={`w-2 h-2 rounded-full transition-colors ${
                isLive ? 'bg-emerald-400' : 'bg-zinc-500'
              }`}
              aria-hidden="true"
            />
            <span className="text-[11px] font-mono">{isLive ? 'Live' : 'Paused'}</span>
          </button>

          {/* User Avatar */}
          <div className="flex items-center gap-2.5 pl-2 border-l border-zinc-800/80">
            <div
              role="img"
              aria-label="Admin User: Account Active"
              className="relative flex items-center justify-center w-7 h-7 rounded-full bg-zinc-800 text-zinc-200 font-semibold text-xs border border-zinc-700"
            >
              A
              <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-zinc-950" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
