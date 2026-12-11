import React, { useState } from 'react';
import { CALENDAR_DAYS } from '../data/mockData';
import {
  canCancelBooking,
  formatCop,
  generateReceiptCode,
  validateBookingForm
} from '../utils/bookingUtils';
import StatusBadge from './StatusBadge';

/**
 * Módulo de Ficha del Prestador, Reserva en 1 Paso y Comprobante Digital (HU-02 / RF-02 a RF-06, RF-09).
 */
export default function BookingView({
  provider,
  slots,
  bookings,
  onBackToCatalog,
  onConfirmBooking,
  onSimulateCollision,
  onCancelBooking
}) {
  const [selectedDay, setSelectedDay] = useState(15);
  const firstFreeSlot = slots.find((s) => s.status === 'free')?.time || '';
  const [selectedSlot, setSelectedSlot] = useState(firstFreeSlot);
  const [collisionMsg, setCollisionMsg] = useState('');
  const [form, setForm] = useState({
    clientName: 'Valentina Gómez',
    phone: '3101234567',
    email: 'valentina.gomez@email.com',
    petName: 'Milo',
    petBreed: 'Perro - Poodle'
  });
  const [errors, setErrors] = useState({});
  const [receipt, setReceipt] = useState(() => bookings.find((b) => b.id === 'PC-2026-8492') || bookings[0]);
  const [cancelCode, setCancelCode] = useState('PC-2026-8492');
  const [cancelFeedback, setCancelFeedback] = useState({ type: '', text: '' });

  const currentDayObj =
    CALENDAR_DAYS.find((d) => d.day === selectedDay) || CALENDAR_DAYS[3];

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSlotCollisionTest = () => {
    const target = selectedSlot || firstFreeSlot;
    if (!target) {
      setCollisionMsg('Todas las franjas libres ya están bloqueadas en este día.');
      return;
    }
    onSimulateCollision(target);
    const nextFree = slots.find((s) => s.status === 'free' && s.time !== target)?.time || '';
    setSelectedSlot(nextFree);
    setCollisionMsg(
      `El horario seleccionado (${target}) acaba de ser ocupado. Por favor elige otro horario libre.`
    );
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    setCollisionMsg('');

    const slotObj = slots.find((s) => s.time === selectedSlot);
    if (!slotObj || slotObj.status !== 'free') {
      setCollisionMsg(
        'El horario seleccionado acaba de ser ocupado o no hay turno elegido. Selecciona una franja libre.'
      );
      return;
    }

    const validation = validateBookingForm(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const code = generateReceiptCode(bookings);
    const newBooking = {
      id: code,
      providerId: provider.id,
      providerName: provider.name,
      day: selectedDay,
      time: selectedSlot,
      client: form.clientName.trim(),
      phone: form.phone.replace(/\s+/g, ''),
      email: form.email.trim(),
      pet: `${form.petName.trim()} (${form.petBreed.trim()})`,
      service: provider.service,
      price: provider.price,
      status: 'Pendiente'
    };

    onConfirmBooking(newBooking);
    setReceipt(newBooking);
    setCancelCode(code);
    const remainingFree = slots.find((s) => s.status === 'free' && s.time !== selectedSlot)?.time || '';
    setSelectedSlot(remainingFree);
  };

  const handleCancelSubmit = (e) => {
    e.preventDefault();
    const targetCode = cancelCode.trim().toUpperCase();
    const found = bookings.find((b) => b.id.toUpperCase() === targetCode);
    const check = canCancelBooking(found, 4);
    if (!check.allowed) {
      setCancelFeedback({ type: 'error', text: check.reason });
      return;
    }
    onCancelBooking(found.id);
    if (receipt && receipt.id === found.id) {
      setReceipt({ ...found, status: 'Cancelada' });
    }
    setCancelFeedback({
      type: 'ok',
      text: `Reserva ${found.id} cancelada exitosamente con ≥ 2h de anticipación.`
    });
  };

  const initials = provider.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <section aria-labelledby="booking-heading">
      <div style={{ marginBottom: 12, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <button type="button" className="btn-link" onClick={onBackToCatalog}>
          ← Volver a resultados del catálogo
        </button>
        <span className="badge-teal">RF-02 • RF-03 • RF-04 • RF-05 • RF-06 • RF-09</span>
      </div>

      <div className="booking-layout">
        <div>
          <article className="card">
            <div className="provider-profile">
              <div className="avatar-lg" aria-hidden="true">
                {initials}
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <h1 id="booking-heading" style={{ fontSize: 21 }}>
                    {provider.name}
                  </h1>
                  <span className="badge-teal">✓ Perfil Verificado</span>
                </div>
                <p className="muted" style={{ margin: '4px 0 8px' }}>
                  {provider.subtitle} • {provider.mode} (Zona {provider.zone})
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span className="badge-amber">
                    ★ {provider.rating} ({provider.reviews} reseñas)
                  </span>
                  <span className="muted-sm">
                    Servicio: <strong>{provider.service}</strong>
                  </span>
                  <span className="muted-sm">
                    Duración: <strong>{provider.duration}</strong>
                  </span>
                  <span className="badge-teal">Tarifa total: {formatCop(provider.price)}</span>
                </div>
              </div>
            </div>
            <div className="transparent-box">✓ Incluye: {provider.includes}</div>
          </article>

          <div className="grid-2" style={{ marginTop: 14 }}>
            <div className="card">
              <div className="card-head">
                <h2>Paso 1: Seleccione fecha</h2>
                <span className="badge-indigo">Octubre 2026</span>
              </div>
              <div className="calendar-grid" role="group" aria-label="Selector de fecha">
                {CALENDAR_DAYS.map((d) => (
                  <button
                    key={d.day}
                    type="button"
                    className={`cal-day ${selectedDay === d.day ? 'selected' : ''}`}
                    onClick={() => setSelectedDay(d.day)}
                    aria-pressed={selectedDay === d.day}
                  >
                    <span>{d.label}</span>
                    <strong>{d.day}</strong>
                  </button>
                ))}
              </div>
              <p className="muted-sm" style={{ marginTop: 10, marginBottom: 0 }}>
                Fecha elegida: <strong>{currentDayObj.fullDate}</strong>
              </p>
            </div>

            <div className="card">
              <div className="card-head">
                <h2>Paso 2: Seleccione hora libre</h2>
                <button
                  type="button"
                  className="btn-link"
                  onClick={handleSlotCollisionTest}
                >
                  Simular colisión (RF-05)
                </button>
              </div>
              <div className="slots-grid" role="group" aria-label="Franjas horarias disponibles">
                {slots.map((slot) => {
                  const isBusy = slot.status === 'busy';
                  const isSelected = !isBusy && selectedSlot === slot.time;
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      disabled={isBusy}
                      className={`slot-chip ${isBusy ? 'disabled' : ''} ${
                        isSelected ? 'selected' : ''
                      }`}
                      onClick={() => {
                        setSelectedSlot(slot.time);
                        setCollisionMsg('');
                      }}
                    >
                      {slot.time} {isBusy ? '• Ocupado' : isSelected ? '• Elegido' : ''}
                    </button>
                  );
                })}
              </div>
              {collisionMsg && (
                <div className="alert-danger" role="alert">
                  {collisionMsg}
                </div>
              )}
            </div>
          </div>
        </div>

        <div>
          <form className="card" onSubmit={handleSubmitBooking} noValidate>
            <div className="card-head">
              <h2>Paso 3: Tus datos y mascota</h2>
              <span className="badge-amber">Sin contraseña previa</span>
            </div>

            <div className="field-group">
              <label htmlFor="booking-client">Nombre del Tutor *</label>
              <input
                id="booking-client"
                className={`field-input ${errors.clientName ? 'input-error' : ''}`}
                value={form.clientName}
                onChange={(e) => handleFieldChange('clientName', e.target.value)}
              />
              {errors.clientName && <span className="error-msg">{errors.clientName}</span>}
            </div>

            <div className="field-group">
              <label htmlFor="booking-phone">Teléfono / WhatsApp (10 dígitos) *</label>
              <input
                id="booking-phone"
                className={`field-input ${errors.phone ? 'input-error' : ''}`}
                value={form.phone}
                onChange={(e) => handleFieldChange('phone', e.target.value)}
              />
              {errors.phone && <span className="error-msg">{errors.phone}</span>}
            </div>

            <div className="field-group">
              <label htmlFor="booking-email">Correo electrónico *</label>
              <input
                id="booking-email"
                type="email"
                className={`field-input ${errors.email ? 'input-error' : ''}`}
                value={form.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
              />
              {errors.email && <span className="error-msg">{errors.email}</span>}
            </div>

            <div className="grid-2">
              <div className="field-group">
                <label htmlFor="booking-pet">Nombre Mascota *</label>
                <input
                  id="booking-pet"
                  className={`field-input ${errors.petName ? 'input-error' : ''}`}
                  value={form.petName}
                  onChange={(e) => handleFieldChange('petName', e.target.value)}
                />
                {errors.petName && <span className="error-msg">{errors.petName}</span>}
              </div>
              <div className="field-group">
                <label htmlFor="booking-breed">Especie y Raza *</label>
                <input
                  id="booking-breed"
                  className={`field-input ${errors.petBreed ? 'input-error' : ''}`}
                  value={form.petBreed}
                  onChange={(e) => handleFieldChange('petBreed', e.target.value)}
                />
                {errors.petBreed && <span className="error-msg">{errors.petBreed}</span>}
              </div>
            </div>

            <div className="summary-box">
              <div className="summary-row">
                <span>Servicio:</span>
                <strong>{provider.service}</strong>
              </div>
              <div className="summary-row">
                <span>Turno:</span>
                <strong>
                  {selectedDay} Oct 2026 • {selectedSlot || 'Sin horario seleccionado'}
                </strong>
              </div>
              <div className="summary-row">
                <span>Total transparente:</span>
                <strong style={{ color: '#0F766E' }}>{formatCop(provider.price)}</strong>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full">
              Confirmar Reserva
            </button>
          </form>

          {receipt && (
            <div className="card receipt-card" data-testid="booking-receipt">
              <div className="card-head">
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  COMPROBANTE DIGITAL (RF-06)
                </span>
                <StatusBadge status={receipt.status} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <strong>Código:</strong>
                <span className="mono-code">{receipt.id}</span>
              </div>
              <p className="muted-sm" style={{ margin: '0 0 12px' }}>
                {receipt.pet} • {receipt.day} Oct 2026 a las {receipt.time} ({receipt.providerName}).
              </p>

              <form onSubmit={handleCancelSubmit} style={{ borderTop: '1px solid #E2E8F0', paddingTop: 10 }}>
                <label htmlFor="cancel-code-input" className="muted-sm" style={{ display: 'block', fontWeight: 700, marginBottom: 6 }}>
                  Autogestión de Cancelación (RF-09 • ≥ 2h de anticipación)
                </label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    id="cancel-code-input"
                    className="field-input"
                    value={cancelCode}
                    onChange={(e) => setCancelCode(e.target.value)}
                    placeholder="Código PC-2026-XXXX"
                  />
                  <button type="submit" className="btn-danger">
                    Cancelar cita
                  </button>
                </div>
                {cancelFeedback.text && (
                  <div
                    className={cancelFeedback.type === 'ok' ? 'alert-success' : 'alert-danger'}
                    role="status"
                  >
                    {cancelFeedback.text}
                  </div>
                )}
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
