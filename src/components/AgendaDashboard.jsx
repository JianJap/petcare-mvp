import React, { useState } from 'react';
import { formatCop } from '../utils/bookingUtils';
import StatusBadge from './StatusBadge';

/**
 * Panel Principal del Prestador "Mi Agenda" y Gestión CRUD de Servicios y Horarios (HU-03 / RF-07, RF-08).
 */
export default function AgendaDashboard({
  bookings,
  slots,
  providerServices,
  onUpdateBookingStatus,
  onAddService,
  onDeleteService,
  onToggleSlot
}) {
  const [newName, setNewName] = useState('');
  const [newDuration, setNewDuration] = useState('60 min');
  const [newPrice, setNewPrice] = useState('38000');
  const [newMode, setNewMode] = useState('A domicilio');
  const [serviceError, setServiceError] = useState('');

  const handleCreateService = (e) => {
    e.preventDefault();
    if (!newName.trim() || Number(newPrice) <= 0) {
      setServiceError('Ingrese el nombre del servicio y una tarifa válida mayor a 0.');
      return;
    }
    setServiceError('');
    onAddService({
      id: `srv-${Date.now()}`,
      name: newName.trim(),
      duration: newDuration.trim() || '60 min',
      price: Number(newPrice),
      mode: newMode
    });
    setNewName('');
  };

  return (
    <section aria-labelledby="agenda-heading">
      <div className="eyebrow">HU-03 / RF-07 / RF-08 • PANEL DEL PRESTADOR (JULIÁN RODRÍGUEZ)</div>
      <h1 id="agenda-heading" style={{ fontSize: 22, marginBottom: 14 }}>
        Panel Principal “Mi Agenda” y Gestión de Servicios
      </h1>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-head">
          <h2>Bandeja Cronológica de Reservas</h2>
          <span className="badge-indigo">{bookings.length} citas registradas</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Código</th>
                <th>Fecha / Hora</th>
                <th>Tutor y Mascota</th>
                <th>Servicio</th>
                <th>Tarifa</th>
                <th>Estado</th>
                <th>Acción rápida (HU-03)</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((row) => (
                <tr key={row.id}>
                  <td>
                    <span className="mono-code">{row.id}</span>
                  </td>
                  <td>
                    {row.day} Oct • <strong>{row.time}</strong>
                  </td>
                  <td>
                    <strong>{row.client}</strong>
                    <div className="muted-sm">{row.pet}</div>
                  </td>
                  <td>{row.service}</td>
                  <td>
                    <strong>{formatCop(row.price)}</strong>
                  </td>
                  <td>
                    <StatusBadge status={row.status} />
                  </td>
                  <td>
                    {row.status === 'Pendiente' && (
                      <button
                        type="button"
                        className="btn-success"
                        onClick={() => onUpdateBookingStatus(row.id, 'Confirmada')}
                      >
                        Confirmar Turno
                      </button>
                    )}
                    {row.status === 'Confirmada' && (
                      <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => onUpdateBookingStatus(row.id, 'Completada')}
                      >
                        Completar
                      </button>
                    )}
                    {(row.status === 'Completada' || row.status === 'Cancelada') && (
                      <span className="muted-sm">Sin acciones</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-head">
            <h2>Gestión de Catálogo de Servicios (RF-08)</h2>
            <span className="badge-teal">{providerServices.length} activos</span>
          </div>

          <form onSubmit={handleCreateService} style={{ marginBottom: 14 }}>
            <div className="field-group">
              <label htmlFor="srv-name">Nombre del servicio</label>
              <input
                id="srv-name"
                className="field-input"
                placeholder="Ej. Limpieza dental preventiva"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
            </div>
            <div className="grid-3">
              <div className="field-group">
                <label htmlFor="srv-duration">Duración</label>
                <input
                  id="srv-duration"
                  className="field-input"
                  value={newDuration}
                  onChange={(e) => setNewDuration(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label htmlFor="srv-price">Tarifa (COP)</label>
                <input
                  id="srv-price"
                  type="number"
                  className="field-input"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                />
              </div>
              <div className="field-group">
                <label htmlFor="srv-mode">Modalidad</label>
                <select
                  id="srv-mode"
                  className="field-input"
                  value={newMode}
                  onChange={(e) => setNewMode(e.target.value)}
                >
                  <option value="A domicilio">A domicilio</option>
                  <option value="En local">En local</option>
                </select>
              </div>
            </div>
            {serviceError && <p className="error-msg">{serviceError}</p>}
            <button type="submit" className="btn-primary">
              + Agregar servicio
            </button>
          </form>

          <table className="data-table">
            <thead>
              <tr>
                <th>Servicio</th>
                <th>Tarifa</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {providerServices.map((srv) => (
                <tr key={srv.id}>
                  <td>
                    <strong>{srv.name}</strong>
                    <div className="muted-sm">
                      {srv.duration} • {srv.mode}
                    </div>
                  </td>
                  <td>{formatCop(srv.price)}</td>
                  <td>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => onDeleteService(srv.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-head">
            <h2>Disponibilidad de Franjas Horarias (RF-08)</h2>
            <span className="muted-sm">Clic para bloquear o habilitar</span>
          </div>
          <div className="slots-grid">
            {slots.map((slot) => (
              <button
                key={slot.time}
                type="button"
                className={`slot-chip ${slot.status === 'busy' ? 'disabled' : 'selected'}`}
                style={{ textDecoration: 'none', cursor: 'pointer' }}
                onClick={() => onToggleSlot(slot.time)}
              >
                {slot.time} • {slot.status === 'busy' ? 'Bloqueado' : 'Disponible'}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
