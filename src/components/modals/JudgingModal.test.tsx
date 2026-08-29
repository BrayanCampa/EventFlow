import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { JudgingModal } from './JudgingModal';
import { EventProvider, useEventContext } from '../../context/EventContext';

const TestWrapper: React.FC = () => {
  const { openModal } = useEventContext();
  React.useEffect(() => {
    openModal('judging');
  }, [openModal]);
  return <JudgingModal />;
};

describe('JudgingModal Component', () => {
  it('renders rubric evaluation sliders with ARIA values and submits evaluation', () => {
    render(
      <EventProvider>
        <TestWrapper />
      </EventProvider>
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();

    const innovationSlider = screen.getByLabelText(/innovation & creativity score/i);
    const executionSlider = screen.getByLabelText(/technical execution & resilience score/i);
    const promptSlider = screen.getByLabelText(/prompt architecture & efficiency score/i);

    expect(innovationSlider).toHaveAttribute('aria-valuemin', '1');
    expect(innovationSlider).toHaveAttribute('aria-valuemax', '10');

    fireEvent.change(innovationSlider, { target: { value: '9.8' } });
    fireEvent.change(executionSlider, { target: { value: '9.5' } });
    fireEvent.change(promptSlider, { target: { value: '9.9' } });

    const submitBtn = screen.getByRole('button', { name: /submit rubric/i });
    fireEvent.click(submitBtn);
  });
});
