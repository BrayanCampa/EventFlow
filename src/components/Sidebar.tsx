import React from 'react';
import { navItemsData } from '../mocks/dashboardData';
import { Icons } from './Icons';

interface SidebarProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  isOpen,
  onClose,
}) => {
  const renderNavIcon = (iconName: string, isActive: boolean) => {
    const iconClass = `w-4 h-4 transition-colors ${
      isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-cyan-300'
    }`;

    switch (iconName) {
      case 'layout-grid':
        return <Icons.LayoutGrid className={iconClass} />;
      case 'users':
        return <Icons.Users className={iconClass} />;
      case 'qr-code':
        return <Icons.QrCode className={iconClass} />;
      case 'swords':
        return <Icons.Swords className={iconClass} />;
      case 'megaphone':
        return <Icons.Megaphone className={iconClass} />;
      case 'scale':
        return <Icons.Scale className={iconClass} />;
      case 'activity':
        return <Icons.Activity className={iconClass} />;
      default:
        return <Icons.LayoutGrid className={iconClass} />;
    }
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Cyber Sidebar Container */}
      <aside
        role="navigation"
        aria-label="Main Operations Navigation"
        className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-slate-950/95 backdrop-blur-xl border-r border-slate-800/90 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top: Brand, Mission Status & Navigation */}
        <div className="p-4 sm:p-5 flex flex-col gap-5">
          {/* Brand Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-indigo-600 to-indigo-900 shadow-lg shadow-cyan-500/20 border border-cyan-400/40" role="img" aria-label="EventFlow Logo">
                <Icons.Zap className="w-5 h-5 text-white animate-pulse" aria-hidden="true" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950" aria-hidden="true" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h1 className="text-base font-bold tracking-tight text-white font-mono">
                    EVENT<span className="text-cyan-400">FLOW</span>
                  </h1>
                  <span className="px-1 py-0.2 text-[8px] font-mono font-bold bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 rounded">
                    v2.4
                  </span>
                </div>
                <p className="text-[10px] font-mono text-slate-400 tracking-wider">
                  PromptWars × AbhiyantriX
                </p>
              </div>
            </div>

            {/* Mobile Close Button */}
            <button
              onClick={onClose}
              type="button"
              aria-label="Close navigation sidebar"
              className="lg:hidden p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/60 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              <Icons.X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Control Room Live Telemetry Status Pill */}
          <div className="flex items-center justify-between px-3 py-2 bg-slate-900/90 rounded-lg border border-slate-800/90 text-xs font-mono" role="status" aria-live="polite">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_#34d399]"></span>
              </span>
              <span className="text-[10px] text-slate-300 font-bold uppercase tracking-wider">
                SYSTEM OPERATIONAL
              </span>
            </div>
            <span className="text-[9px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/40 px-1.5 py-0.5 rounded">
              ONLINE
            </span>
          </div>

          {/* Navigation Items */}
          <nav aria-label="Console Views" className="flex flex-col gap-1">
            <span className="px-2 text-[9px] font-mono uppercase tracking-widest text-slate-500 font-bold mb-1">
              [OPERATIONS CONSOLE]
            </span>
            {navItemsData.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={`${item.label} ${item.badge ? `(${item.badge})` : ''}`}
                  onClick={() => {
                    onSelectTab(item.id);
                    onClose();
                  }}
                  className={`group flex items-center justify-between w-full px-3 py-2 rounded-lg text-xs font-mono font-medium transition-all duration-200 cursor-pointer focus:outline-none focus:ring-1 focus:ring-cyan-400 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/15 via-indigo-500/10 to-transparent text-white border-l-2 border-cyan-400 shadow-sm shadow-cyan-500/10'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {renderNavIcon(item.icon, isActive)}
                    <span className="tracking-tight">{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[9px] font-mono font-bold uppercase tracking-wider px-1.5 py-0.5 rounded ${
                        item.badgeType === 'live'
                          ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 shadow-[0_0_8px_rgba(16,185,129,0.2)] animate-pulse'
                          : item.badgeType === 'alert'
                          ? 'bg-amber-950/80 text-amber-300 border border-amber-500/40'
                          : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: Telemetry HUD & Secure External Resources */}
        <div className="flex flex-col gap-2 p-3.5 m-3">
          {/* External Secure Documentation Link */}
          <div className="flex items-center justify-between px-2 py-1.5 rounded-lg bg-slate-950/60 border border-slate-800/80 text-[10px] font-mono text-slate-400">
            <span>External Protocol:</span>
            <a
              href="https://github.com/BrayanCampa/EventFlow"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View EventFlow repository on GitHub (opens in new tab)"
              className="text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1 focus:outline-none focus:ring-1 focus:ring-cyan-400 rounded px-1"
            >
              <span>GitHub Docs</span>
              <Icons.ArrowUpRight className="w-3 h-3 inline" aria-hidden="true" />
            </a>
          </div>

          {/* Hardware Telemetry HUD */}
          <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-3 font-mono text-[10px]" aria-label="Cluster Hardware Telemetry">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-slate-300 font-bold">
                <Icons.Cpu className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                <span>CLUSTER-EF01</span>
              </div>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-2 gap-2 text-slate-400 pt-2 border-t border-slate-800/80">
              <div>
                <span className="text-slate-600 text-[8px] uppercase tracking-widest block font-bold">LATENCY</span>
                <span className="text-cyan-400 font-bold">12.4 ms</span>
              </div>
              <div>
                <span className="text-slate-600 text-[8px] uppercase tracking-widest block font-bold">THROUGHPUT</span>
                <span className="text-emerald-400 font-bold">48.2 ops/s</span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
