import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ActivityFeed } from './ActivityFeed';
import { EventProvider } from '../context/EventContext';

describe('ActivityFeed Component', () => {
  it('renders category filter buttons and filters live activity feed', () => {
    render(
      <EventProvider>
        <ActivityFeed />
      </EventProvider>
    );

    const filterGroup = screen.getByRole('group', { name: /activity categories/i });
    expect(filterGroup).toBeInTheDocument();

    const allBtn = screen.getByRole('button', { name: /filter by all telemetry/i });
    expect(allBtn).toHaveAttribute('aria-pressed', 'true');

    const battlesBtn = screen.getByRole('button', { name: /filter by arena duels/i });
    fireEvent.click(battlesBtn);
    expect(battlesBtn).toHaveAttribute('aria-pressed', 'true');
    expect(allBtn).toHaveAttribute('aria-pressed', 'false');

    const feed = screen.getByRole('feed', { name: /live activities stream/i });
    expect(feed).toBeInTheDocument();
  });
});
