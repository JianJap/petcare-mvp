import { describe, it, expect, vi } from 'vitest';
import {
  clearPersistedState,
  loadPersistedState,
  savePersistedState
} from '../../utils/storageUtils';

describe('storageUtils - Pruebas Unitarias', () => {
  const fallback = {
    bookings: [{ id: 'PC-1' }],
    slots: [{ time: '09:00 AM', status: 'free' }],
    providerServices: [{ id: 'srv-1', name: 'Baño' }]
  };

  it('retorna el respaldo cuando localStorage está vacío o contiene JSON corrupto', () => {
    expect(loadPersistedState(fallback)).toEqual(fallback);
    window.localStorage.setItem('petcare_mvp_state_v2', '{corrupt-json');
    expect(loadPersistedState(fallback)).toEqual(fallback);
  });

  it('guarda, lee y limpia correctamente el estado persistido', () => {
    const updated = {
      bookings: [{ id: 'PC-2' }],
      slots: [{ time: '10:00 AM', status: 'busy' }],
      providerServices: [{ id: 'srv-2', name: 'Corte' }]
    };
    expect(savePersistedState(updated)).toBe(true);
    expect(loadPersistedState(fallback)).toEqual(updated);
    expect(clearPersistedState()).toBe(true);
    expect(loadPersistedState(fallback)).toEqual(fallback);
  });

  it('maneja errores de escritura en localStorage sin lanzar excepciones', () => {
    const spy = vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });
    expect(savePersistedState(fallback)).toBe(false);
    spy.mockRestore();
  });
});
