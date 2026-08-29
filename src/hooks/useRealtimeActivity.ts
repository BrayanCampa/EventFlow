import { useState, useEffect, useCallback, useMemo } from 'react';
import type { ActivityEvent, DashboardStats, EventCategory, EventSeverity } from '../types/dashboard';
import { initialActivities, initialStats } from '../mocks/dashboardData';

const PARTICIPANT_NAMES = [
  'Alex Rivera', 'Elena Rostova', 'Kenji Tanaka', 'Valeria Orozco', 
  'Marcus Vance', 'Zoe Lin', 'Santiago Morales', 'Aria Montgomery', 
  'Farah Al-Mansoor', 'Nikolai Volkov', 'Liam O’Connor', 'Maya Patel'
];

const TEAMS = [
  'Quantum Pulse', 'SynapseForge', 'PromptShield', 'NeuroMatrix', 
  'CyberLogic', 'VectorOps', 'TokenMasters', 'ZeroShot Heroes', 
  'Cognitive Swarm', 'DeepSynthetics', 'ChainOfThought', 'LatentSpace'
];

const JUDGES = [
  'Dr. Evelyn Vance', 'Dr. Aris Thorne', 'Eng. Mariana Rojas', 
  'Prof. Kenji Sato', 'Dr. Beatrice Dupont', 'Eng. David Chen'
];

const STATIONS = [
  'Station 01 Main Terminal', 'Station 02 FastTrack NFC', 
  'North Turnstile QR', 'VIP / Mentor Gate'
];

const ARENAS = [
  'Arena Alpha (LLM Jailbreak)', 'Arena Beta (Agent Swarms)', 
  'Arena Gamma (Speed Optimization)', 'Arena Delta (Context Extraction)'
];

const ANNOUNCEMENT_MESSAGES = [
  'Notice: GPU inference cluster scaled to 100% capacity.',
  'Technical Mentorship Desk open in Main Mezzanine Hall.',
  'Reminder: Submission freeze in 45 minutes.',
  'Hydration and snack stations active in Lounge Area.',
  'Bonus Prompt Criteria: +5 pts for token count < 200.'
];

export const useRealtimeActivity = () => {
  const [activities, setActivities] = useState<ActivityEvent[]>(initialActivities);
  const [stats, setStats] = useState<DashboardStats>(initialStats);
  const [isLive, setIsLive] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const formatTimeAgo = useCallback((date: Date): string => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 10) return 'Just now';
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  }, []);

  const addEvent = useCallback((eventData: Omit<ActivityEvent, 'id' | 'timestamp' | 'rawTime'>) => {
    const rawTime = new Date();
    const newEvent: ActivityEvent = {
      ...eventData,
      id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      rawTime,
      timestamp: 'Just now',
    };

    setActivities(prev => [newEvent, ...prev.slice(0, 49)]);
    setLastUpdated(rawTime);

    setStats(prevStats => {
      const updated = { ...prevStats };
      if (eventData.category === 'checkin') {
        const currentVal = typeof updated.checkins.value === 'number' ? updated.checkins.value : 428;
        const total = typeof updated.totalParticipants.value === 'number' ? updated.totalParticipants.value : 512;
        const newVal = Math.min(total, currentVal + 1);
        const progress = Number(((newVal / 600) * 100).toFixed(1));
        const pending = Math.max(0, 600 - newVal);
        
        updated.checkins = {
          ...updated.checkins,
          value: newVal,
          progress,
          sublabel: `${pending} attendees queued / pending`,
          change: `${progress}% accredited`,
        };
      } else if (eventData.category === 'match') {
        const currentMatches = typeof updated.activeMatches.value === 'number' ? updated.activeMatches.value : 28;
        const completed = typeof updated.activeMatches.secondaryMetric?.value === 'number' ? updated.activeMatches.secondaryMetric.value : 114;
        updated.activeMatches = {
          ...updated.activeMatches,
          value: currentMatches + (Math.random() > 0.5 ? 1 : 0),
          secondaryMetric: {
            label: 'Closed Duels',
            value: completed + 1,
          },
        };
      } else if (eventData.category === 'judging') {
        const currentJudging = typeof updated.judgingCompleted.value === 'number' ? updated.judgingCompleted.value : 142;
        const newVal = currentJudging + 1;
        const progress = Math.min(100, Number(((newVal / 180) * 100).toFixed(1)));
        updated.judgingCompleted = {
          ...updated.judgingCompleted,
          value: newVal,
          progress,
          change: `${progress}% of rubrics`,
        };
      }
      return updated;
    });

    return newEvent;
  }, []);

  const handleQuickAction = useCallback((actionId: string) => {
    if (actionId === 'qa-broadcast') {
      const randomMsg = ANNOUNCEMENT_MESSAGES[Math.floor(Math.random() * ANNOUNCEMENT_MESSAGES.length)];
      addEvent({
        category: 'announcement',
        title: '📢 Global Terminal Broadcast',
        description: randomMsg,
        severity: 'warning',
        metadata: {
          station: 'Central Operations Console',
        },
      });
    } else if (actionId === 'qa-checkin') {
      const pName = PARTICIPANT_NAMES[Math.floor(Math.random() * PARTICIPANT_NAMES.length)];
      const team = TEAMS[Math.floor(Math.random() * TEAMS.length)];
      const station = STATIONS[Math.floor(Math.random() * STATIONS.length)];
      const badgeId = `NFC-${Math.floor(1000 + Math.random() * 9000)}`;

      addEvent({
        category: 'checkin',
        title: `FastTrack Check-in: ${pName}`,
        description: `Attendee from "${team}" accredited with badge key ${badgeId}.`,
        severity: 'info',
        metadata: {
          participantName: pName,
          teamName: team,
          station,
          badgeId,
        },
      });
    } else if (actionId === 'qa-match') {
      const team1 = TEAMS[Math.floor(Math.random() * TEAMS.length)];
      let team2 = TEAMS[Math.floor(Math.random() * TEAMS.length)];
      while (team2 === team1) {
        team2 = TEAMS[Math.floor(Math.random() * TEAMS.length)];
      }
      const arena = ARENAS[Math.floor(Math.random() * ARENAS.length)];
      const score1 = (88 + Math.random() * 11).toFixed(1);
      const score2 = (88 + Math.random() * 11).toFixed(1);

      addEvent({
        category: 'match',
        title: `Combat Deployed: ${arena.split(' ')[1] || 'Arena Alpha'}`,
        description: `Live duel commenced: ${team1} vs ${team2} in Autonomous Reasoning.`,
        severity: 'success',
        metadata: {
          arena,
          teamName: `${team1} vs ${team2}`,
          score: `${score1} - ${score2}`,
        },
      });
    } else if (actionId === 'qa-judging') {
      const judge = JUDGES[Math.floor(Math.random() * JUDGES.length)];
      const team = TEAMS[Math.floor(Math.random() * TEAMS.length)];
      const score = (90 + Math.random() * 9.8).toFixed(1);

      addEvent({
        category: 'judging',
        title: `Judge Rubric Submitted`,
        description: `${judge} scored "${team}" with ${score}/100 rating.`,
        severity: 'success',
        metadata: {
          judgeName: judge,
          teamName: team,
          score: `${score} / 100`,
        },
      });
    }
  }, [addEvent]);

  useEffect(() => {
    if (!isLive) return;

    const intervalTime = 4500 + Math.floor(Math.random() * 3500);

    const timer = setInterval(() => {
      const eventTypes: Array<{ category: EventCategory; severity: EventSeverity }> = [
        { category: 'checkin', severity: 'info' },
        { category: 'match', severity: 'success' },
        { category: 'judging', severity: 'success' },
        { category: 'checkin', severity: 'info' },
        { category: 'match', severity: 'info' },
        { category: 'system', severity: 'info' },
      ];

      const chosen = eventTypes[Math.floor(Math.random() * eventTypes.length)];

      if (chosen.category === 'checkin') {
        const pName = PARTICIPANT_NAMES[Math.floor(Math.random() * PARTICIPANT_NAMES.length)];
        const team = TEAMS[Math.floor(Math.random() * TEAMS.length)];
        const station = STATIONS[Math.floor(Math.random() * STATIONS.length)];
        const badgeId = `NFC-${Math.floor(1000 + Math.random() * 9000)}`;

        addEvent({
          category: 'checkin',
          title: `Access Authorized: ${pName}`,
          description: `Ingress recorded at ${station} for team "${team}".`,
          severity: 'info',
          metadata: {
            participantName: pName,
            teamName: team,
            station,
            badgeId,
          },
        });
      } else if (chosen.category === 'match') {
        const teamA = TEAMS[Math.floor(Math.random() * TEAMS.length)];
        let teamB = TEAMS[Math.floor(Math.random() * TEAMS.length)];
        while (teamB === teamA) teamB = TEAMS[Math.floor(Math.random() * TEAMS.length)];
        const arena = ARENAS[Math.floor(Math.random() * ARENAS.length)];
        const sA = (90 + Math.random() * 9).toFixed(1);
        const sB = (85 + Math.random() * 9).toFixed(1);

        addEvent({
          category: 'match',
          title: `Combat Concluded: ${arena.split(' ')[0]} ${arena.split(' ')[1]}`,
          description: `${teamA} prevailed over ${teamB} (${sA} vs ${sB} pts) in Prompt Infiltration.`,
          severity: 'success',
          metadata: {
            arena,
            teamName: teamA,
            score: `${sA} pts`,
          },
        });
      } else if (chosen.category === 'judging') {
        const judge = JUDGES[Math.floor(Math.random() * JUDGES.length)];
        const team = TEAMS[Math.floor(Math.random() * TEAMS.length)];
        const score = (91 + Math.random() * 8.5).toFixed(1);

        addEvent({
          category: 'judging',
          title: `Rubric Scoring Sync: ${judge}`,
          description: `Evaluated architecture for "${team}" with ${score}/100 score.`,
          severity: 'success',
          metadata: {
            judgeName: judge,
            teamName: team,
            score: `${score} / 100`,
          },
        });
      } else if (chosen.category === 'system') {
        const lat = Math.floor(10 + Math.random() * 8);
        addEvent({
          category: 'system',
          title: 'Telemetry Cluster Heartbeat',
          description: `All terminal nodes streaming live telemetry with latency of ${lat}ms.`,
          severity: 'info',
        });
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isLive, addEvent]);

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

  const filteredActivities = useMemo(() => {
    return activities.filter(act => {
      const matchesCategory =
        selectedCategory === 'all' || act.category === selectedCategory;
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

  const toggleLive = useCallback(() => {
    setIsLive(prev => !prev);
  }, []);

  const clearActivities = useCallback(() => {
    setActivities([]);
  }, []);

  return {
    activities: filteredActivities,
    rawActivitiesCount: activities.length,
    stats,
    isLive,
    toggleLive,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    handleQuickAction,
    addEvent,
    clearActivities,
    lastUpdated,
  };
};
