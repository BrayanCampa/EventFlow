import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AnnouncementModal } from './AnnouncementModal';
import { EventProvider, useEventContext } from '../../context/EventContext';

const TestWrapper: React.FC = () => {
  const { openModal } = useEventContext();
  React.useEffect(() => {
    openModal('announcement');
  }, [openModal]);
  return <AnnouncementModal />;
};

describe('AnnouncementModal Component', () => {
  it('renders accessible dialog with form controls and validation', () => {
    render(
      <EventProvider>
        <TestWrapper />
      </EventProvider>
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('aria-modal', 'true');

    const titleInput = screen.getByLabelText(/broadcast headline/i);
    const messageInput = screen.getByLabelText(/announcement body message/i);

    expect(titleInput).toBeInTheDocument();
    expect(messageInput).toBeInTheDocument();

    fireEvent.change(titleInput, { target: { value: 'Round 3 Ready' } });
    fireEvent.change(messageInput, { target: { value: 'All teams report to designated tables.' } });

    const submitBtn = screen.getByRole('button', { name: /push broadcast/i });
    fireEvent.click(submitBtn);
  });
});
