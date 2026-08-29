import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CheckInModal } from './CheckInModal';
import { EventProvider, useEventContext } from '../../context/EventContext';

const TestWrapper: React.FC = () => {
  const { openModal } = useEventContext();
  React.useEffect(() => {
    openModal('checkin');
  }, [openModal]);
  return <CheckInModal />;
};

describe('CheckInModal Component', () => {
  it('renders scanner dialog and processes badge check-in', () => {
    render(
      <EventProvider>
        <TestWrapper />
      </EventProvider>
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();

    const scanBtn = screen.getByRole('button', { name: /simulate instant check-in scan/i });
    expect(scanBtn).toBeInTheDocument();
    fireEvent.click(scanBtn);
  });
});
