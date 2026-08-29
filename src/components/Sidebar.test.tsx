import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Sidebar } from './Sidebar';
import { EventProvider } from '../context/EventContext';

describe('Sidebar Component', () => {
  it('renders navigation links and flags current active page with aria-current="page"', () => {
    const setActiveTab = vi.fn();
    render(
      <EventProvider>
        <Sidebar
          activeTab="dashboard"
          setActiveTab={setActiveTab}
          isOpen={true}
          setIsOpen={() => {}}
        />
      </EventProvider>
    );

    const nav = screen.getByRole('navigation', { name: /main operations navigation/i });
    expect(nav).toBeInTheDocument();

    const dashboardBtn = screen.getByRole('button', { name: /telemetry mission control/i });
    expect(dashboardBtn).toHaveAttribute('aria-current', 'page');

    const participantsBtn = screen.getByRole('button', { name: /participants roster/i });
    expect(participantsBtn).not.toHaveAttribute('aria-current');

    fireEvent.click(participantsBtn);
    expect(setActiveTab).toHaveBeenCalledWith('participants');
  });

  it('contains secure external repository link with rel="noopener noreferrer"', () => {
    render(
      <EventProvider>
        <Sidebar
          activeTab="dashboard"
          setActiveTab={() => {}}
          isOpen={true}
          setIsOpen={() => {}}
        />
      </EventProvider>
    );

    const externalLink = screen.getByRole('link', { name: /github repository/i });
    expect(externalLink).toHaveAttribute('target', '_blank');
    expect(externalLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(externalLink).toHaveAttribute('href', 'https://github.com/BrayanCampa/EventFlow');
  });
});
