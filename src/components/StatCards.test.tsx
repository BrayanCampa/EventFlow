import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatCards } from './StatCards';
import { EventProvider } from '../context/EventContext';

describe('StatCards Component', () => {
  it('renders 4 metric cards with progress bars and ARIA values', () => {
    render(
      <EventProvider>
        <StatCards />
      </EventProvider>
    );

    const progressbars = screen.getAllByRole('progressbar');
    expect(progressbars.length).toBeGreaterThan(0);

    progressbars.forEach((bar) => {
      expect(bar).toHaveAttribute('aria-valuemin', '0');
      expect(bar).toHaveAttribute('aria-valuemax', '100');
      expect(bar).toHaveAttribute('aria-valuenow');
    });

    expect(screen.getByText('Total Hackers')).toBeInTheDocument();
    expect(screen.getByText('Verified Check-ins')).toBeInTheDocument();
    expect(screen.getByText('Live Arena Battles')).toBeInTheDocument();
    expect(screen.getByText('Rubric Evaluations')).toBeInTheDocument();
  });
});
