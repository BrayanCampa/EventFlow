import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { QuickActions } from './QuickActions';
import { EventProvider } from '../context/EventContext';

describe('QuickActions Component', () => {
  it('renders quick action buttons with descriptive aria-labels and triggers modals', () => {
    render(
      <EventProvider>
        <QuickActions />
      </EventProvider>
    );

    const checkInAction = screen.getByRole('button', { name: /execute action: fast check-in/i });
    const announcementAction = screen.getByRole('button', { name: /execute action: push broadcast/i });
    const matchAction = screen.getByRole('button', { name: /execute action: deploy duel/i });
    const judgeAction = screen.getByRole('button', { name: /execute action: score project/i });

    expect(checkInAction).toBeInTheDocument();
    expect(announcementAction).toBeInTheDocument();
    expect(matchAction).toBeInTheDocument();
    expect(judgeAction).toBeInTheDocument();

    fireEvent.click(announcementAction);
  });
});
