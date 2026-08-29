import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('EventFlow Application Root', () => {
  it('renders skip to main content navigation link', () => {
    render(<App />);
    const skipLink = screen.getByRole('link', { name: /skip to main content/i });
    expect(skipLink).toBeInTheDocument();
    expect(skipLink).toHaveAttribute('href', '#main-content');
  });

  it('renders mission control header, sidebar, and main dashboard view', () => {
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /main operations navigation/i })).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    expect(screen.getByText(/mission control & telemetry overview/i)).toBeInTheDocument();
  });

  it('switches views when sidebar tab items are clicked', () => {
    render(<App />);

    const participantsTab = screen.getByRole('button', { name: /participants roster/i });
    fireEvent.click(participantsTab);

    expect(screen.getByText(/participants & teams roster/i)).toBeInTheDocument();

    const judgingTab = screen.getByRole('button', { name: /judging & rubrics/i });
    fireEvent.click(judgingTab);

    expect(screen.getByText(/project rubrics & live scoring panel/i)).toBeInTheDocument();

    const matchmakingTab = screen.getByRole('button', { name: /promptwars arenas/i });
    fireEvent.click(matchmakingTab);

    expect(screen.getByText(/live battle registry/i)).toBeInTheDocument();

    const announcementsTab = screen.getByRole('button', { name: /announcements broadcast/i });
    fireEvent.click(announcementsTab);

    expect(screen.getByText(/announcements & screen broadcasts/i)).toBeInTheDocument();

    const telemetryTab = screen.getByRole('button', { name: /system telemetry/i });
    fireEvent.click(telemetryTab);

    expect(screen.getByText(/audit logs & infrastructure health/i)).toBeInTheDocument();
  });
});
