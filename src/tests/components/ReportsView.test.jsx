import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReportsView from '../../components/ReportsView';
import { INITIAL_BOOKINGS, INITIAL_SLOTS } from '../../data/mockData';

describe('ReportsView - Pruebas de Componente', () => {
  it('muestra KPIs operativos, tabla de usabilidad y permite restablecer demo', async () => {
    const user = userEvent.setup();
    const onResetDemoData = vi.fn();
    render(
      <ReportsView
        bookings={INITIAL_BOOKINGS}
        slots={INITIAL_SLOTS}
        onResetDemoData={onResetDemoData}
      />
    );

    expect(screen.getByTestId('kpi-total')).toHaveTextContent('4');
    expect(screen.getByTestId('kpi-confirmed')).toHaveTextContent('3');
    expect(screen.getByText(/SUS: 90\.2 \/ 100/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Restablecer datos demo/i }));
    expect(onResetDemoData).toHaveBeenCalledTimes(1);
  });
});
