import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../../App';

describe('Flujo Completo MVP PetCare - Prueba de Integración (HU-01 -> HU-02 -> HU-03 -> Reportes)', () => {
  it('integra búsqueda en catálogo, reserva con comprobante, confirmación en Mi Agenda y reporte KPI', async () => {
    const user = userEvent.setup();
    render(<App />);

    // 1. HU-01: Buscar en catálogo y abrir agenda del proveedor
    await user.selectOptions(screen.getByLabelText(/Zona \/ Localidad/i), 'Chapinero');
    expect(screen.getByText('Paseos Seguros Parque Virrey')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Ver agenda y reservar/i }));

    // 2. HU-02: Completar datos y confirmar nueva reserva sin contraseña previa
    await user.clear(screen.getByLabelText(/Nombre del Tutor/i));
    await user.type(screen.getByLabelText(/Nombre del Tutor/i), 'Laura Morales');
    await user.clear(screen.getByLabelText(/Nombre Mascota/i));
    await user.type(screen.getByLabelText(/Nombre Mascota/i), 'Kira');
    await user.click(screen.getByRole('button', { name: /Confirmar Reserva/i }));

    const receipt = screen.getByTestId('booking-receipt');
    expect(receipt).toHaveTextContent('Kira');
    expect(receipt).toHaveTextContent('Pendiente');

    // 3. Login como Prestador y salto automático a "Mi Agenda"
    await user.click(screen.getByRole('button', { name: /Login \/ Registro/i }));
    await user.click(screen.getByRole('button', { name: /Ingresar al Sistema/i }));
    expect(screen.getByTestId('active-role-pill')).toHaveTextContent('Prestador');

    // 4. HU-03: La nueva reserva de Laura Morales aparece en la bandeja y se confirma en 1 clic
    expect(screen.getByText('Laura Morales')).toBeInTheDocument();
    const confirmButtons = screen.getAllByRole('button', { name: 'Confirmar Turno' });
    await user.click(confirmButtons[0]);

    // 5. Verificar que los KPIs de Reportes reflejan la cita agregada (5 reservas)
    await user.click(screen.getByRole('button', { name: /Reportes y Validación UX/i }));
    expect(screen.getByTestId('kpi-total')).toHaveTextContent('5');
  });
});
