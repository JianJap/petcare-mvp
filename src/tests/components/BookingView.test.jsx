import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingView from '../../components/BookingView';
import { INITIAL_BOOKINGS, INITIAL_PROVIDERS, INITIAL_SLOTS } from '../../data/mockData';

describe('BookingView - Pruebas de Componente (HU-02 / RF-05 / RF-09)', () => {
  it('valida formulario, simula colisión concurrente y genera reserva + cancelación', async () => {
    const user = userEvent.setup();
    const onConfirmBooking = vi.fn();
    const onSimulateCollision = vi.fn();
    const onCancelBooking = vi.fn();

    render(
      <BookingView
        provider={INITIAL_PROVIDERS[0]}
        slots={INITIAL_SLOTS}
        bookings={INITIAL_BOOKINGS}
        onBackToCatalog={vi.fn()}
        onConfirmBooking={onConfirmBooking}
        onSimulateCollision={onSimulateCollision}
        onCancelBooking={onCancelBooking}
      />
    );

    // Simular colisión concurrente (RF-05)
    await user.click(screen.getByRole('button', { name: /Simular colisión/i }));
    expect(onSimulateCollision).toHaveBeenCalledWith('09:00 AM');
    expect(screen.getByRole('alert')).toHaveTextContent(/acaba de ser ocupado/i);

    // Probar validación en línea borrando el teléfono
    const phoneInput = screen.getByLabelText(/Teléfono/i);
    await user.clear(phoneInput);
    await user.type(phoneInput, '123');
    await user.click(screen.getByRole('button', { name: /Confirmar Reserva/i }));
    expect(screen.getByText(/teléfono celular válido de 10 dígitos/i)).toBeInTheDocument();

    // Corregir teléfono y confirmar reserva válida
    await user.clear(phoneInput);
    await user.type(phoneInput, '3109876543');
    await user.click(screen.getByRole('button', { name: /Confirmar Reserva/i }));
    expect(onConfirmBooking).toHaveBeenCalledTimes(1);

    // Autogestión de cancelación RF-09 sobre código existente
    const cancelInput = screen.getByLabelText(/Autogestión de Cancelación/i);
    await user.clear(cancelInput);
    await user.type(cancelInput, 'PC-2026-8492');
    await user.click(screen.getByRole('button', { name: /Cancelar cita/i }));
    expect(onCancelBooking).toHaveBeenCalledWith('PC-2026-8492');
  });
});
