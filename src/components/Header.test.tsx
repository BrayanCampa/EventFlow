import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Header } from './Header';
import { EventProvider } from '../context/EventContext';

describe('Header Component', () => {
  it('renders banner role, title, and search input with ARIA attributes', () => {
    render(
      <EventProvider>
        <Header activeTab="dashboard" isSidebarOpen={false} setIsSidebarOpen={() => {}} />
      </EventProvider>
    );

    const banner = screen.getByRole('banner');
    expect(banner).toBeInTheDocument();

    const searchInput = screen.getByRole('textbox', { name: /search participants/i });
    expect(searchInput).toBeInTheDocument();
    expect(searchInput).toHaveAttribute('id', 'global-search-input');
  });

  it('toggles live mode button with aria-pressed state', () => {
    render(
      <EventProvider>
        <Header activeTab="dashboard" isSidebarOpen={false} setIsSidebarOpen={() => {}} />
      </EventProvider>
    );

    const liveButton = screen.getByRole('button', { name: /toggle live telemetry stream/i });
    expect(liveButton).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(liveButton);
    expect(liveButton).toHaveAttribute('aria-pressed', 'false');
  });

  it('renders breadcrumbs navigation for active tab', () => {
    render(
      <EventProvider>
        <Header activeTab="judging" isSidebarOpen={false} setIsSidebarOpen={() => {}} />
      </EventProvider>
    );

    const breadcrumbNav = screen.getByRole('navigation', { name: /breadcrumb/i });
    expect(breadcrumbNav).toBeInTheDocument();
    expect(screen.getByText('Judging & Rubrics')).toBeInTheDocument();
  });
});
