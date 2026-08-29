export type EventCategory = 'checkin' | 'match' | 'judging' | 'announcement' | 'system' | 'award';

export type EventSeverity = 'info' | 'success' | 'warning' | 'critical';

export interface ActivityEvent {
  id: string;
  category: EventCategory;
  title: string;
  description: string;
  timestamp: string;
  rawTime: Date;
  severity: EventSeverity;
  metadata?: {
    participantName?: string;
    teamName?: string;
    score?: string | number;
    arena?: string;
    station?: string;
    judgeName?: string;
    badgeId?: string;
  };
}

export interface StatMetric {
  id: string;
  label: string;
  value: number | string;
  change: string;
  isPositive: boolean;
  sublabel: string;
  progress?: number; // 0 to 100
  secondaryMetric?: {
    label: string;
    value: string | number;
  };
  accentColor: 'indigo' | 'emerald' | 'cyan' | 'amber' | 'rose' | 'purple';
}

export interface DashboardStats {
  totalParticipants: StatMetric;
  checkins: StatMetric;
  activeMatches: StatMetric;
  judgingCompleted: StatMetric;
}

export interface QuickActionItem {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  shortcut?: string;
  badge?: string;
  variant: 'primary' | 'secondary' | 'accent' | 'warning';
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  badge?: string | number;
  badgeType?: 'live' | 'count' | 'alert';
}

export interface ArenaStatus {
  id: string;
  name: string;
  currentMatch?: {
    teamA: string;
    teamB: string;
    round: string;
    score?: string;
  };
  status: 'active' | 'in_queue' | 'standby' | 'judging';
}

export interface Participant {
  id: string;
  name: string;
  email: string;
  team: string;
  role: 'Prompt Engineer' | 'AI Researcher' | 'Fullstack Dev' | 'Product Lead' | 'ML Ops';
  status: 'checked_in' | 'pending';
  badgeId?: string;
  checkInStation?: string;
  checkInTime?: string;
}

export interface Match {
  id: string;
  arenaId: string;
  arenaName: string;
  category: string;
  teamA: string;
  teamB: string;
  scoreA?: number;
  scoreB?: number;
  status: 'active' | 'judging' | 'completed' | 'queued';
  round: string;
  timestamp: string;
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  priority: 'normal' | 'high' | 'urgent';
  target: 'all' | 'teams' | 'judges';
  author: string;
  timestamp: string;
}

export interface ProjectEvaluation {
  id: string;
  projectName: string;
  teamName: string;
  category: string;
  judgeName: string;
  scores: {
    innovation: number;
    execution: number;
    promptDesign: number;
  };
  totalScore: number;
  feedback: string;
  timestamp: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  timestamp: number;
}
