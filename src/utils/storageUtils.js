const STORAGE_KEY = 'petcare_mvp_state_v2';

/**
 * Carga el estado persistido del MVP desde localStorage con respaldo seguro ante errores.
 */
export function loadPersistedState(fallbackState) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallbackState;
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallbackState;
    const parsed = JSON.parse(raw);
    return {
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : fallbackState.bookings,
      slots: Array.isArray(parsed.slots) ? parsed.slots : fallbackState.slots,
      providerServices: Array.isArray(parsed.providerServices)
        ? parsed.providerServices
        : fallbackState.providerServices
    };
  } catch {
    return fallbackState;
  }
}

/**
 * Guarda las reservas, franjas y servicios del MVP en localStorage.
 */
export function savePersistedState(state) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

/**
 * Elimina el estado guardado en localStorage para restablecer los datos semilla de demostración.
 */
export function clearPersistedState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
