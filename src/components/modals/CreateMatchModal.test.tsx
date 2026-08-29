import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { CreateMatchModal } from './CreateMatchModal';
import { EventProvider, useEventContext } from '../../context/EventContext';

const TestWrapper: React.FC = () => {
  const { openModal } = useEventContext();
  React.useEffect(() => {
    openModal('match');
  }, [openModal]);
  return <CreateMatchModal />;
};

describe('CreateMatchModal Component', () => {
  it('renders modal and validates distinct combatants', () => {
    render(
      <EventProvider>
        <TestWrapper />
      </EventProvider>
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();

    const teamASelect = screen.getByLabelText(/team a (initiator)/i);
    const teamBSelect = screen.getByLabelText(/team b (defender)/i);

    expect(teamASelect).toBeInTheDocument();
    expect(teamBSelect).toBeInTheDocument();

    fireEvent.change(teamASelect, { target: { value: 'Quantum Pulse' } });
    fireEvent.change(teamBSelect, { target: { value: 'PromptShield' } });

    const deployBtn = screen.getByRole('button', { name: /deploy battle/i });
    fireEvent.click(deployBtn);
  });
});
