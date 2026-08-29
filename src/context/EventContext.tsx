/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import type {
  ActivityEvent,
  DashboardStats,
  Participant,
  Match,
  Announcement,
  ProjectEvaluation,
  ArenaStatus,
  ToastMessage,
} from '../types/dashboard';
import {
  initialStats,
  initialActivities,
  initialParticipants,
  initialMatches,
  initialAnnouncements,
  initialEvaluations,
  arenaStatusesData,
} from '../mocks/dashboardData';

const SIMULATION_NAMES = [
  'Alex Rivera', 'Elena Rostova', 'Kenji Tanaka', 'Valeria Orozco',
  'Marcus Vance', 'Zoe Lin', 'Santiago Morales', 'Aria Montgomery',
  'Farah Al-Mansoor', 'Nikolai Volkov', 'Liam O’Connor', 'Maya Patel'
];

const SIMULATION_TEAMS = [
  'Quantum Pulse', 'SynapseForge', 'PromptShield', 'NeuroMatrix',
  'CyberLogic', 'VectorOps', 'TokenMasters', 'ZeroShot Heroes',
  'Cognitive Swarm', 'DeepSynthetics', 'ChainOfThought', 'LatentSpace'
];

const SIMULATION_JUDGES = [
  'Dr. Evelyn Vance', 'Dr. Aris Thorne', 'Eng. Mariana Rojas',
  'Prof. Kenji Sato', 'Dr. Beatrice Dupont', 'Eng. David Chen'
];

const SIMULATION_ARENAS = [
  'Arena Alpha (LLM Jailbreak)', 'Arena Beta (Agent Swarms)',
  'Arena Gamma (Speed Optimization)', 'Arena Delta (Context Extraction)'
];

const SIMULATION_STATIONS = [
  'Station 01 Main Terminal', 'Station 02 FastTrack NFC',
  'North Turnstile QR', 'VIP / Mentor Gate'
];

export interface EventContextType {
  // Stats & Feeds
  stats: DashboardStats;
  activities: ActivityEvent[];
  filteredActivities: ActivityEvent[];
  participants: Participant[];
  matches: Match[];
  announcements: Announcement[];
  evaluations: ProjectEvaluation[];
  arenas: ArenaStatus[];
  
  // Realtime & Search Controls
  isLive: boolean;
  toggleLive: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  clearActivities: () => void;
  
  // Toast Notification System
  toasts: ToastMessage[];
  addToast: (title: string, message: string, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
  
  // Modals Management
  isAnnouncementModalOpen: boolean;
  isCheckInModalOpen: boolean;
  isMatchModalOpen: boolean;
  isJudgingModalOpen: boolean;
  openModal: (modal: 'announcement' | 'checkin' | 'match' | 'judging') => void;
  closeModal: (modal: 'announcement' | 'checkin' | 'match' | 'judging') => void;

  // Domain Actions
  createAnnouncement: (data: {
    title: string;
    message: string;
    priority: 'normal' | 'high' | 'urgent';
    target: 'all' | 'teams' | 'judges';
  }) => void;

  checkInParticipant: (participantId: string, badgeId?: string, station?: string) => void;
  
  addParticipant: (data: {
    name: string;
    email: string;
    team: string;
    role: Participant['role'];
  }) => void;

  createMatch: (data: {
    arenaName: string;
    category: string;
    teamA: string;
    teamB: string;
  }) => void;

  submitEvaluation: (data: {
    projectName: string;
    teamName: string;
    category: string;
    judgeName: string;
    scores: { innovation: number; execution: number; promptDesign: number };
    feedback: string;
  }) => void;

  triggerQuickAction: (actionId: string) => void;
}

const EventContext = createContext<EventContextType | undefined>(undefined);

export const EventProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [stats, setStats] = useState<DashboardStats>(initialStats);
  const [activities, setActivities] = useState<ActivityEvent[]>(initialActivities);
  const [participants, setParticipants] = useState<Participant[]>(initialParticipants);
  const [matches, setMatches] = useState<Match[]>(initialMatches);
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
  const [evaluations, setEvaluations] = useState<ProjectEvaluation[]>(initialEvaluations);
  const [arenas, setArenas] = useState<ArenaStatus[]>(arenaStatusesData);
  
  const [isLive, setIsLive] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Modals state
  const [isAnnouncementModalOpen, setIsAnnouncementModalOpen] = useState(false);
  const [isCheckInModalOpen, setIsCheckInModalOpen] = useState(false);
  const [isMatchModalOpen, setIsMatchModalOpen] = useState(false);
  const [isJudgingModalOpen, setIsJudgingModalOpen] = useState(false);

  // Helper: Format Relative Time
  const formatTimeAgo = useCallback((date: Date): string => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 10) return 'Just now';
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  }, []);

  // Toast Dispatcher
  const addToast = useCallback((title: string, message: string, type: ToastMessage['type'] = 'info') => {
    const newToast: ToastMessage = {
      id: `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      title,
      message,
      type,
      timestamp: Date.now(),
    };
    setToasts(prev => [newToast, ...prev.slice(0, 4)]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Modal Openers
  const openModal = useCallback((modal: 'announcement' | 'checkin' | 'match' | 'judging') => {
    if (modal === 'announcement') setIsAnnouncementModalOpen(true);
    if (modal === 'checkin') setIsCheckInModalOpen(true);
    if (modal === 'match') setIsMatchModalOpen(true);
    if (modal === 'judging') setIsJudgingModalOpen(true);
  }, []);

  const closeModal = useCallback((modal: 'announcement' | 'checkin' | 'match' | 'judging') => {
    if (modal === 'announcement') setIsAnnouncementModalOpen(false);
    if (modal === 'checkin') setIsCheckInModalOpen(false);
    if (modal === 'match') setIsMatchModalOpen(false);
    if (modal === 'judging') setIsJudgingModalOpen(false);
  }, []);

  // Add an Activity to the stream
  const addActivity = useCallback((eventData: Omit<ActivityEvent, 'id' | 'timestamp' | 'rawTime'>) => {
    const rawTime = new Date();
    const newEvent: ActivityEvent = {
      ...eventData,
      id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      rawTime,
      timestamp: 'Just now',
    };
    setActivities(prev => [newEvent, ...prev.slice(0, 49)]);
    return newEvent;
  }, []);

  // CREATE ANNOUNCEMENT
  const createAnnouncement = useCallback((data: {
    title: string;
    message: string;
    priority: 'normal' | 'high' | 'urgent';
    target: 'all' | 'teams' | 'judges';
  }) => {
    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      title: data.title,
      message: data.message,
      priority: data.priority,
      target: data.target,
      author: 'Operations Command',
      timestamp: 'Just now',
    };

    setAnnouncements(prev => [newAnn, ...prev]);

    addActivity({
      category: 'announcement',
      title: `Global Broadcast: ${data.title}`,
      description: data.message,
      severity: data.priority === 'urgent' ? 'critical' : data.priority === 'high' ? 'warning' : 'info',
      metadata: {
        station: `Target: ${data.target.toUpperCase()} | Priority: ${data.priority.toUpperCase()}`,
      },
    });

    addToast('Broadcast Dispatched', `Announcement pushed to ${data.target.toUpperCase()} screens.`, 'warning');
    setIsAnnouncementModalOpen(false);
  }, [addActivity, addToast]);

  // CHECK-IN PARTICIPANT
  const checkInParticipant = useCallback((participantId: string, badgeId?: string, station?: string) => {
    const generatedBadge = badgeId || `NFC-${Math.floor(1000 + Math.random() * 9000)}`;
    const selectedStation = station || 'Station 01 FastTrack';

    let checkedUser: Participant | undefined;

    setParticipants(prev =>
      prev.map(p => {
        if (p.id === participantId) {
          checkedUser = {
            ...p,
            status: 'checked_in',
            badgeId: generatedBadge,
            checkInStation: selectedStation,
            checkInTime: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          };
          return checkedUser;
        }
        return p;
      })
    );

    const userName = checkedUser ? checkedUser.name : 'Attendee';
    const userTeam = checkedUser ? checkedUser.team : 'PromptWars Team';

    // Increment Check-in Stats
    setStats(prev => {
      const current = typeof prev.checkins.value === 'number' ? prev.checkins.value : 428;
      const total = typeof prev.totalParticipants.value === 'number' ? prev.totalParticipants.value : 512;
      const newVal = Math.min(total, current + 1);
      const progress = Number(((newVal / 600) * 100).toFixed(1));
      const pending = Math.max(0, 600 - newVal);

      return {
        ...prev,
        checkins: {
          ...prev.checkins,
          value: newVal,
          progress,
          sublabel: `${pending} attendees queued / pending`,
          change: `${progress}% accredited`,
        },
      };
    });

    addActivity({
      category: 'checkin',
      title: `Access Authorized: ${userName}`,
      description: `Credential ${generatedBadge} assigned for team "${userTeam}" at ${selectedStation}.`,
      severity: 'info',
      metadata: {
        participantName: userName,
        teamName: userTeam,
        station: selectedStation,
        badgeId: generatedBadge,
      },
    });

    addToast('Check-in Complete', `${userName} (${userTeam}) verified with badge ${generatedBadge}`, 'success');
    setIsCheckInModalOpen(false);
  }, [addActivity, addToast]);

  // ADD PARTICIPANT
  const addParticipant = useCallback((data: {
    name: string;
    email: string;
    team: string;
    role: Participant['role'];
  }) => {
    const newParticipant: Participant = {
      id: `p-${Date.now()}`,
      name: data.name,
      email: data.email,
      team: data.team,
      role: data.role,
      status: 'pending',
    };

    setParticipants(prev => [newParticipant, ...prev]);

    setStats(prev => {
      const current = typeof prev.totalParticipants.value === 'number' ? prev.totalParticipants.value : 512;
      const newVal = current + 1;
      const progress = Number(((newVal / 600) * 100).toFixed(1));
      return {
        ...prev,
        totalParticipants: {
          ...prev.totalParticipants,
          value: newVal,
          progress,
        },
      };
    });

    addToast('Participant Registered', `${data.name} added to Team "${data.team}".`, 'info');
  }, [addToast]);

  // CREATE MATCH
  const createMatch = useCallback((data: {
    arenaName: string;
    category: string;
    teamA: string;
    teamB: string;
  }) => {
    const newMatch: Match = {
      id: `m-${Date.now()}`,
      arenaId: `ar-${Date.now()}`,
      arenaName: data.arenaName,
      category: data.category,
      teamA: data.teamA,
      teamB: data.teamB,
      status: 'active',
      round: 'Round 4 Showdown',
      timestamp: 'Just now',
    };

    setMatches(prev => [newMatch, ...prev]);

    // Update Arena Status
    setArenas(prev =>
      prev.map(ar => {
        if (ar.name.includes(data.arenaName) || ar.id === 'ar-1') {
          return {
            ...ar,
            status: 'active',
            currentMatch: {
              teamA: data.teamA,
              teamB: data.teamB,
              round: 'Round 4',
              score: 'In Progress',
            },
          };
        }
        return ar;
      })
    );

    // Update active matches stat
    setStats(prev => {
      const active = typeof prev.activeMatches.value === 'number' ? prev.activeMatches.value : 28;
      return {
        ...prev,
        activeMatches: {
          ...prev.activeMatches,
          value: active + 1,
        },
      };
    });

    addActivity({
      category: 'match',
      title: `Prompt Duel Initialized: ${data.arenaName}`,
      description: `Live showdown commenced: ${data.teamA} vs ${data.teamB} in "${data.category}".`,
      severity: 'success',
      metadata: {
        arena: data.arenaName,
        teamName: `${data.teamA} vs ${data.teamB}`,
      },
    });

    addToast('Duel Deployed', `${data.teamA} vs ${data.teamB} initialized in ${data.arenaName}`, 'success');
    setIsMatchModalOpen(false);
  }, [addActivity, addToast]);

  // SUBMIT EVALUATION
  const submitEvaluation = useCallback((data: {
    projectName: string;
    teamName: string;
    category: string;
    judgeName: string;
    scores: { innovation: number; execution: number; promptDesign: number };
    feedback: string;
  }) => {
    const rawTotal = (data.scores.innovation + data.scores.execution + data.scores.promptDesign) / 3;
    const totalScore = Number((rawTotal * 10).toFixed(1)); // Out of 100

    const newEval: ProjectEvaluation = {
      id: `eval-${Date.now()}`,
      projectName: data.projectName,
      teamName: data.teamName,
      category: data.category,
      judgeName: data.judgeName,
      scores: data.scores,
      totalScore,
      feedback: data.feedback,
      timestamp: 'Just now',
    };

    setEvaluations(prev => [newEval, ...prev]);

    // Update Judging Stats
    setStats(prev => {
      const current = typeof prev.judgingCompleted.value === 'number' ? prev.judgingCompleted.value : 142;
      const newVal = current + 1;
      const progress = Math.min(100, Number(((newVal / 180) * 100).toFixed(1)));
      return {
        ...prev,
        judgingCompleted: {
          ...prev.judgingCompleted,
          value: newVal,
          progress,
          change: `${progress}% of rubrics`,
        },
      };
    });

    addActivity({
      category: 'judging',
      title: `Evaluation Scored: ${data.projectName}`,
      description: `${data.judgeName} awarded ${totalScore}/100 to team "${data.teamName}".`,
      severity: 'success',
      metadata: {
        judgeName: data.judgeName,
        teamName: data.teamName,
        score: `${totalScore} / 100`,
      },
    });

    addToast('Rubric Submitted', `${data.projectName} scored with ${totalScore}/100 by ${data.judgeName}`, 'success');
    setIsJudgingModalOpen(false);
  }, [addActivity, addToast]);

  // Handle Quick Action Trigger
  const triggerQuickAction = useCallback((actionId: string) => {
    if (actionId === 'qa-broadcast') {
      openModal('announcement');
    } else if (actionId === 'qa-checkin') {
      openModal('checkin');
    } else if (actionId === 'qa-match') {
      openModal('match');
    } else if (actionId === 'qa-judging') {
      openModal('judging');
    }
  }, [openModal]);

  // Periodic Random Background Telemetry Generator
  useEffect(() => {
    if (!isLive) return;

    const intervalTime = 5000 + Math.floor(Math.random() * 4000);

    const timer = setInterval(() => {
      const pick = Math.random();

      if (pick < 0.35) {
        // Simulated Check-in
        const pName = SIMULATION_NAMES[Math.floor(Math.random() * SIMULATION_NAMES.length)];
        const team = SIMULATION_TEAMS[Math.floor(Math.random() * SIMULATION_TEAMS.length)];
        const station = SIMULATION_STATIONS[Math.floor(Math.random() * SIMULATION_STATIONS.length)];
        const badgeId = `NFC-${Math.floor(1000 + Math.random() * 9000)}`;

        addActivity({
          category: 'checkin',
          title: `FastTrack RFID Verified: ${pName}`,
          description: `Attendee from team "${team}" granted Level-2 access at ${station}.`,
          severity: 'info',
          metadata: {
            participantName: pName,
            teamName: team,
            station,
            badgeId,
          },
        });

        setStats(prev => {
          const current = typeof prev.checkins.value === 'number' ? prev.checkins.value : 428;
          const total = typeof prev.totalParticipants.value === 'number' ? prev.totalParticipants.value : 512;
          const newVal = Math.min(total, current + 1);
          return {
            ...prev,
            checkins: {
              ...prev.checkins,
              value: newVal,
            },
          };
        });
      } else if (pick < 0.7) {
        // Simulated Duel Finish
        const teamA = SIMULATION_TEAMS[Math.floor(Math.random() * SIMULATION_TEAMS.length)];
        let teamB = SIMULATION_TEAMS[Math.floor(Math.random() * SIMULATION_TEAMS.length)];
        while (teamB === teamA) teamB = SIMULATION_TEAMS[Math.floor(Math.random() * SIMULATION_TEAMS.length)];
        const arena = SIMULATION_ARENAS[Math.floor(Math.random() * SIMULATION_ARENAS.length)];
        const sA = (91 + Math.random() * 8).toFixed(1);
        const sB = (85 + Math.random() * 8).toFixed(1);

        addActivity({
          category: 'match',
          title: `Combat Concluded: ${arena.split(' ')[0]} ${arena.split(' ')[1]}`,
          description: `${teamA} prevailed over ${teamB} (${sA} vs ${sB} pts) in Prompt Infiltration Trial.`,
          severity: 'success',
          metadata: {
            arena,
            teamName: teamA,
            score: `${sA} pts`,
          },
        });
      } else if (pick < 0.9) {
        // Simulated Judging
        const judge = SIMULATION_JUDGES[Math.floor(Math.random() * SIMULATION_JUDGES.length)];
        const team = SIMULATION_TEAMS[Math.floor(Math.random() * SIMULATION_TEAMS.length)];
        const score = (90 + Math.random() * 9.5).toFixed(1);

        addActivity({
          category: 'judging',
          title: `Rubric Scoring Sync: ${judge}`,
          description: `Evaluated autonomous agent behavior for "${team}" with ${score}/100 rating.`,
          severity: 'success',
          metadata: {
            judgeName: judge,
            teamName: team,
            score: `${score} / 100`,
          },
        });
      } else {
        // System Heartbeat
        const lat = Math.floor(11 + Math.random() * 5);
        addActivity({
          category: 'system',
          title: 'Telemetry Cluster Heartbeat',
          description: `All terminal nodes streaming live telemetry with nominal latency of ${lat}ms.`,
          severity: 'info',
        });
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isLive, addActivity]);

  // Periodic Relative Timestamp Refresh
  useEffect(() => {
    const timer = setInterval(() => {
      setActivities(prev =>
        prev.map(act => ({
          ...act,
          timestamp: formatTimeAgo(act.rawTime),
        }))
      );
    }, 10000);

    return () => clearInterval(timer);
  }, [formatTimeAgo]);

  // Filtered Activities
  const filteredActivities = useMemo(() => {
    return activities.filter(act => {
      const matchesCategory = selectedCategory === 'all' || act.category === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        act.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        act.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        act.metadata?.participantName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        act.metadata?.teamName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        act.metadata?.arena?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        act.metadata?.judgeName?.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activities, selectedCategory, searchQuery]);

  const toggleLive = useCallback(() => setIsLive(prev => !prev), []);
  const clearActivities = useCallback(() => setActivities([]), []);

  const value = {
    stats,
    activities,
    filteredActivities,
    participants,
    matches,
    announcements,
    evaluations,
    arenas,
    isLive,
    toggleLive,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    clearActivities,
    toasts,
    addToast,
    removeToast,
    isAnnouncementModalOpen,
    isCheckInModalOpen,
    isMatchModalOpen,
    isJudgingModalOpen,
    openModal,
    closeModal,
    createAnnouncement,
    checkInParticipant,
    addParticipant,
    createMatch,
    submitEvaluation,
    triggerQuickAction,
  };

  return <EventContext.Provider value={value}>{children}</EventContext.Provider>;
};

export const useEventContext = () => {
  const context = useContext(EventContext);
  if (!context) {
    throw new Error('useEventContext must be used within an EventProvider');
  }
  return context;
};
