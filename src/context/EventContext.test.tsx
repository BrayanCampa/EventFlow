import React from 'react';
import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { EventProvider, useEventContext } from './EventContext';

const wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <EventProvider>{children}</EventProvider>
);

describe('EventContext State Management', () => {
  it('initializes with default mock data and dashboard metrics', () => {
    const { result } = renderHook(() => useEventContext(), { wrapper });

    expect(result.current.participants.length).toBeGreaterThan(0);
    expect(result.current.matches.length).toBeGreaterThan(0);
    expect(result.current.announcements.length).toBeGreaterThan(0);
    expect(result.current.evaluations.length).toBeGreaterThan(0);
    expect(result.current.arenas.length).toBe(4);
    expect(result.current.stats.totalParticipants.value).toBe(148);
  });

  it('allows opening and closing modals', () => {
    const { result } = renderHook(() => useEventContext(), { wrapper });

    expect(result.current.isAnnouncementModalOpen).toBe(false);

    act(() => {
      result.current.openModal('announcement');
    });
    expect(result.current.isAnnouncementModalOpen).toBe(true);

    act(() => {
      result.current.closeModal('announcement');
    });
    expect(result.current.isAnnouncementModalOpen).toBe(false);
  });

  it('allows adding and checking in participants', () => {
    const { result } = renderHook(() => useEventContext(), { wrapper });

    const initialCount = result.current.participants.length;

    act(() => {
      result.current.addParticipant({
        name: 'Grace Hopper',
        email: 'grace@navy.mil',
        team: 'Quantum Pulse',
        role: 'AI Researcher',
      });
    });

    expect(result.current.participants.length).toBe(initialCount + 1);
    const added = result.current.participants[0];
    expect(added.name).toBe('Grace Hopper');
    expect(added.status).toBe('checked_in');

    const pending = result.current.participants.find(p => p.status === 'pending');
    if (pending) {
      act(() => {
        result.current.checkInParticipant(pending.id);
      });
      const updated = result.current.participants.find(p => p.id === pending.id);
      expect(updated?.status).toBe('checked_in');
    }
  });

  it('allows adding announcements and creates telemetry activity', () => {
    const { result } = renderHook(() => useEventContext(), { wrapper });

    const prevAnnouncementsCount = result.current.announcements.length;
    const prevActivitiesCount = result.current.activities.length;

    act(() => {
      result.current.addAnnouncement({
        title: 'Dinner Served',
        message: 'Food trucks are ready in Hall C.',
        priority: 'high',
        target: 'all',
        author: 'Staff',
      });
    });

    expect(result.current.announcements.length).toBe(prevAnnouncementsCount + 1);
    expect(result.current.activities.length).toBe(prevActivitiesCount + 1);
    expect(result.current.announcements[0].title).toBe('Dinner Served');
  });

  it('allows submitting project evaluations', () => {
    const { result } = renderHook(() => useEventContext(), { wrapper });

    const prevEvalCount = result.current.evaluations.length;

    act(() => {
      result.current.submitEvaluation({
        projectName: 'Smart Contract Auditor AI',
        teamName: 'PromptShield',
        category: 'AI Security & Defense',
        judgeName: 'Dr. Evelyn Vance',
        scores: {
          innovation: 9.5,
          execution: 9.0,
          promptDesign: 9.5,
        },
        feedback: 'Impressive zero-day detection capabilities.',
      });
    });

    expect(result.current.evaluations.length).toBe(prevEvalCount + 1);
    expect(result.current.evaluations[0].projectName).toBe('Smart Contract Auditor AI');
  });

  it('allows creating matches and assigning them to arenas', () => {
    const { result } = renderHook(() => useEventContext(), { wrapper });

    const prevMatchCount = result.current.matches.length;

    act(() => {
      result.current.createMatch({
        arenaId: 'arena-gamma',
        arenaName: 'Arena Gamma (Security & Jailbreak)',
        teamA: 'PromptShield',
        teamB: 'Quantum Pulse',
        category: 'AI Security & Defense',
        round: 'Semi-Final #1',
      });
    });

    expect(result.current.matches.length).toBe(prevMatchCount + 1);
    const gammaArena = result.current.arenas.find(a => a.id === 'arena-gamma');
    expect(gammaArena?.currentMatch?.teamA).toBe('PromptShield');
  });

  it('manages toasts and activity clearing', () => {
    const { result } = renderHook(() => useEventContext(), { wrapper });

    act(() => {
      result.current.addToast('Test Toast', 'Testing message', 'info');
    });
    expect(result.current.toasts.length).toBeGreaterThan(0);

    act(() => {
      result.current.clearActivities();
    });
    expect(result.current.activities.length).toBe(0);
  });
});
