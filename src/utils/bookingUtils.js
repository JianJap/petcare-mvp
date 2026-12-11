/**
 * Formatea un valor numérico en pesos colombianos (COP).
 */
export function formatCop(amount) {
  const num = Number(amount) || 0;
  return '$' + num.toLocaleString('es-CO') + ' COP';
}

/**
 * Filtra la lista de proveedores según búsqueda de texto, categoría, zona y modalidad.
 */
export function filterProviders(providers, filters) {
  const query = (filters.query || '').trim().toLowerCase();
  const category = filters.category || 'Todas';
  const zone = filters.zone || 'Todas';
  const mode = filters.mode || 'Todas';

  return providers.filter((p) => {
    const matchesQuery =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.service.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query);
    const matchesCategory = category === 'Todas' || p.category === category;
    const matchesZone = zone === 'Todas' || p.zone === zone;
    const matchesMode = mode === 'Todas' || p.mode === mode;
    return matchesQuery && matchesCategory && matchesZone && matchesMode;
  });
}

/**
 * Valida los campos obligatorios del formulario de reserva rápida (HU-02).
 */
export function validateBookingForm(form) {
  const errors = {};
  const cleanPhone = (form.phone || '').replace(/\s+/g, '');

  if (!form.clientName || form.clientName.trim().length < 3) {
    errors.clientName = 'Ingrese el nombre completo del tutor (mínimo 3 caracteres).';
  }
  if (!/^\d{10}$/.test(cleanPhone)) {
    errors.phone = 'Ingrese un teléfono celular válido de 10 dígitos en Colombia.';
  }
  if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Ingrese un correo electrónico válido para enviar el comprobante.';
  }
  if (!form.petName || form.petName.trim().length < 2) {
    errors.petName = 'Ingrese el nombre de la mascota.';
  }
  if (!form.petBreed || form.petBreed.trim().length < 2) {
    errors.petBreed = 'Indique la especie y raza de la mascota.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

/**
 * Valida los datos de registro o inicio de sesión (RF-07 / RNF-02).
 */
export function validateAuthCredentials({ email, password, fullName, isRegister }) {
  const errors = {};
  if (isRegister && (!fullName || fullName.trim().length < 3)) {
    errors.fullName = 'El nombre completo es obligatorio (mínimo 3 caracteres).';
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Correo electrónico inválido.';
  }
  if (!password || password.length < 6) {
    errors.password = 'La contraseña debe tener al menos 6 caracteres.';
  }
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

/**
 * Genera un código único legible de comprobante digital PetCare (RF-06).
 */
export function generateReceiptCode(existingBookings = []) {
  const baseNumber = 8500 + existingBookings.length + Math.floor(Math.random() * 90);
  return `PC-2026-${baseNumber}`;
}

/**
 * Verifica si un código de reserva puede cancelarse con al menos 2 horas de anticipación (RF-09).
 */
export function canCancelBooking(booking, hoursBeforeAppointment = 4) {
  if (!booking) {
    return { allowed: false, reason: 'No se encontró una reserva con ese código.' };
  }
  if (booking.status === 'Cancelada') {
    return { allowed: false, reason: 'La cita ya se encuentra cancelada.' };
  }
  if (booking.status === 'Completada') {
    return { allowed: false, reason: 'No es posible cancelar un servicio ya completado.' };
  }
  if (hoursBeforeAppointment < 2) {
    return {
      allowed: false,
      reason: 'La cancelación directa requiere al menos 2 horas de anticipación (RF-09).'
    };
  }
  return { allowed: true, reason: '' };
}

/**
 * Calcula los indicadores operativos (KPIs) dinámicos para el módulo de Reportes.
 */
export function computeOperationalKpis(bookings = [], slots = []) {
  const total = bookings.length;
  const confirmed = bookings.filter((b) => b.status === 'Confirmada').length;
  const completed = bookings.filter((b) => b.status === 'Completada').length;
  const pending = bookings.filter((b) => b.status === 'Pendiente').length;
  const canceled = bookings.filter((b) => b.status === 'Cancelada').length;

  const projectedRevenue = bookings
    .filter((b) => b.status !== 'Cancelada')
    .reduce((sum, b) => sum + (Number(b.price) || 0), 0);

  const totalSlots = slots.length || 1;
  const busySlots = slots.filter((s) => s.status === 'busy').length;
  const occupancyRate = Math.round((busySlots / totalSlots) * 100);

  return {
    total,
    confirmed,
    completed,
    pending,
    canceled,
    projectedRevenue,
    occupancyRate
  };
}
