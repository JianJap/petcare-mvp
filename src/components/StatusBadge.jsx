import React from 'react';

const STATUS_CONFIG = {
  Pendiente: { className: 'status-pill status-pendiente', icon: '•' },
  Confirmada: { className: 'status-pill status-confirmada', icon: '✓' },
  Completada: { className: 'status-pill status-completada', icon: '★' },
  Cancelada: { className: 'status-pill status-cancelada', icon: '✕' }
};

/**
 * Insignia accesible de estado de cita: combina ícono, texto y contraste WCAG AA.
 */
export default function StatusBadge({ status }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.Pendiente;
  return (
    <span className={cfg.className} data-testid={`status-badge-${status}`}>
      <span aria-hidden="true">{cfg.icon}</span> {status}
    </span>
  );
}
