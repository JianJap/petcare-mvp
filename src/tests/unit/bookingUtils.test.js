import { describe, it, expect } from 'vitest';
import { INITIAL_PROVIDERS, INITIAL_SLOTS, INITIAL_BOOKINGS } from '../../data/mockData';
import {
  formatCop,
  filterProviders,
  validateBookingForm,
  validateAuthCredentials,
  generateReceiptCode,
  canCancelBooking,
  computeOperationalKpis
} from '../../utils/bookingUtils';

describe('bookingUtils - Pruebas Unitarias', () => {
  it('formatCop formatea montos en pesos colombianos (COP)', () => {
    expect(formatCop(40000)).toContain('40');
    expect(formatCop(40000)).toContain('COP');
    expect(formatCop(null)).toBe('$0 COP');
  });

  it('filterProviders filtra por categoría, zona, modalidad y texto de búsqueda', () => {
    const northGrooming = filterProviders(INITIAL_PROVIDERS, {
      query: 'baño',
      category: 'Peluquería',
      zone: 'Norte',
      mode: 'A domicilio'
    });
    expect(northGrooming).toHaveLength(1);
    expect(northGrooming[0].id).toBe('julian');

    const empty = filterProviders(INITIAL_PROVIDERS, {
      query: 'no-existe-servicio',
      category: 'Todas',
      zone: 'Todas',
      mode: 'Todas'
    });
    expect(empty).toHaveLength(0);
  });

  it('validateBookingForm detecta campos inválidos y acepta datos válidos de tutor y mascota', () => {
    const invalid = validateBookingForm({
      clientName: 'A',
      phone: '123',
      email: 'correo-malo',
      petName: '',
      petBreed: 'X'
    });
    expect(invalid.isValid).toBe(false);
    expect(Object.keys(invalid.errors)).toHaveLength(5);

    const valid = validateBookingForm({
      clientName: 'Valentina Gómez',
      phone: '310 123 4567',
      email: 'valentina@email.com',
      petName: 'Milo',
      petBreed: 'Perro - Poodle'
    });
    expect(valid.isValid).toBe(true);
    expect(valid.errors).toEqual({});
  });

  it('validateAuthCredentials valida credenciales de login y registro', () => {
    const badRegister = validateAuthCredentials({
      email: 'mal',
      password: '123',
      fullName: 'Al',
      isRegister: true
    });
    expect(badRegister.isValid).toBe(false);
    expect(badRegister.errors.fullName).toBeDefined();
    expect(badRegister.errors.email).toBeDefined();
    expect(badRegister.errors.password).toBeDefined();

    const goodLogin = validateAuthCredentials({
      email: 'julian@petcare.co',
      password: 'Password123',
      isRegister: false
    });
    expect(goodLogin.isValid).toBe(true);
  });

  it('generateReceiptCode genera códigos con formato PC-2026-XXXX', () => {
    const code = generateReceiptCode(INITIAL_BOOKINGS);
    expect(code).toMatch(/^PC-2026-\d{4,}$/);
  });

  it('canCancelBooking aplica la regla RF-09 (>= 2h de anticipación y estado válido)', () => {
    expect(canCancelBooking(null, 4).allowed).toBe(false);
    expect(canCancelBooking({ status: 'Cancelada' }, 4).allowed).toBe(false);
    expect(canCancelBooking({ status: 'Completada' }, 4).allowed).toBe(false);
    expect(canCancelBooking({ status: 'Pendiente' }, 1).allowed).toBe(false);
    expect(canCancelBooking({ status: 'Pendiente' }, 3).allowed).toBe(true);
  });

  it('computeOperationalKpis calcula métricas agregadas excluyendo canceladas en ingresos', () => {
    const sampleBookings = [
      ...INITIAL_BOOKINGS,
      { id: 'PC-99', status: 'Cancelada', price: 50000 }
    ];
    const kpis = computeOperationalKpis(sampleBookings, INITIAL_SLOTS);
    expect(kpis.total).toBe(5);
    expect(kpis.confirmed).toBe(2);
    expect(kpis.completed).toBe(1);
    expect(kpis.pending).toBe(1);
    expect(kpis.canceled).toBe(1);
    expect(kpis.projectedRevenue).toBe(160000);
    expect(kpis.occupancyRate).toBe(17);
  });
});
