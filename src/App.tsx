import { useState } from 'react';
import { EventProvider } from './context/EventContext';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { ParticipantsView } from './components/views/ParticipantsView';
import { CheckInView } from './components/views/CheckInView';
import { MatchmakingView } from './components/views/MatchmakingView';
import { AnnouncementsView } from './components/views/AnnouncementsView';
import { JudgingView } from './components/views/JudgingView';
import { TelemetryView } from './components/views/TelemetryView';
import { AnnouncementModal } from './components/modals/AnnouncementModal';
import { CheckInModal } from './components/modals/CheckInModal';
import { CreateMatchModal } from './components/modals/CreateMatchModal';
import { JudgingModal } from './components/modals/JudgingModal';
import { ToastContainer } from './components/Toast';

function AppContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'participants':
        return <ParticipantsView />;
      case 'checkin':
        return <CheckInView />;
      case 'matchmaking':
        return <MatchmakingView />;
      case 'announcements':
        return <AnnouncementsView />;
      case 'judging':
        return <JudgingView />;
      case 'telemetry':
        return <TelemetryView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen cyber-grid-bg text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main App Layout */}
      <div className="lg:pl-72 flex flex-col min-h-screen w-full">
        {/* Header */}
        <Header onToggleSidebar={() => setSidebarOpen(prev => !prev)} />

        {/* Dynamic View Content */}
        <main id="main-content" role="main" tabIndex={-1} className="flex-1 w-full pb-12 outline-none">
          {renderActiveView()}
        </main>
      </div>

      {/* Interactive Global Modals */}
      <AnnouncementModal />
      <CheckInModal />
      <CreateMatchModal />
      <JudgingModal />

      {/* Real-time Toast Notifications Container */}
      <ToastContainer />
    </div>
  );
}

export function App() {
  return (
    <EventProvider>
      <AppContent />
    </EventProvider>
  );
}

export default App;
