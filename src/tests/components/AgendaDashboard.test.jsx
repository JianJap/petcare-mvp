import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AgendaDashboard from '../../components/AgendaDashboard';
import {
  INITIAL_BOOKINGS,
  INITIAL_PROVIDER_SERVICES,
  INITIAL_SLOTS
} from '../../data/mockData';

describe('AgendaDashboard - Pruebas de Componente (HU-03 / RF-08)', () => {
  it('permite confirmar turno en 1 clic, gestionar servicios CRUD y alternar franjas', async () => {
    const user = userEvent.setup();
    const onUpdateBookingStatus = vi.fn();
    const onAddService = vi.fn();
    const onDeleteService = vi.fn();
    const onToggleSlot = vi.fn();

    render(
      <AgendaDashboard
        bookings={INITIAL_BOOKINGS}
        slots={INITIAL_SLOTS}
        providerServices={INITIAL_PROVIDER_SERVICES}
        onUpdateBookingStatus={onUpdateBookingStatus}
        onAddService={onAddService}
        onDeleteService={onDeleteService}
        onToggleSlot={onToggleSlot}
      />
    );

    // HU-03: Confirmar turno pendiente en 1 clic
    await user.click(screen.getByRole('button', { name: 'Confirmar Turno' }));
    expect(onUpdateBookingStatus).toHaveBeenCalledWith('PC-2026-8492', 'Confirmada');

    // RF-08: Agregar un nuevo servicio al catálogo del prestador
    await user.type(screen.getByLabelText(/Nombre del servicio/i), 'Limpieza dental');
    await user.click(screen.getByRole('button', { name: /\+ Agregar servicio/i }));
    expect(onAddService).toHaveBeenCalledTimes(1);

    // RF-08: Eliminar un servicio
    const delButtons = screen.getAllByRole('button', { name: 'Eliminar' });
    await user.click(delButtons[0]);
    expect(onDeleteService).toHaveBeenCalledWith('srv-1');

    // RF-08: Bloquear/Habilitar franja horaria
    await user.click(screen.getByRole('button', { name: /09:00 AM/i }));
    expect(onToggleSlot).toHaveBeenCalledWith('09:00 AM');
  });
});
