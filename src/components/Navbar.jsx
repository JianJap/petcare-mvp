import React from 'react';

const NAV_ITEMS = [
  { id: 'catalogo', label: 'Catálogo (HU-01)' },
  { id: 'reserva', label: 'Reserva y Comprobante (HU-02)' },
  { id: 'auth', label: 'Login / Registro' },
  { id: 'agenda', label: 'Mi Agenda y Gestión (HU-03)' },
  { id: 'reportes', label: 'Reportes y Validación UX' }
];

/**
 * Barra superior persistente del MVP con navegación por módulos, rol activo y vista 360px.
 */
export default function Navbar({
  activeView,
  onNavigate,
  userRole,
  mobilePreview,
  onToggleMobile
}) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button
          type="button"
          className="brand"
          onClick={() => onNavigate('catalogo')}
          aria-label="Ir al inicio de PetCare"
        >
          <span className="brand-logo" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="7" cy="9" r="2.2" fill="currentColor" />
              <circle cx="12" cy="6.5" r="2.2" fill="currentColor" />
              <circle cx="17" cy="9" r="2.2" fill="currentColor" />
              <path
                d="M12 11.5c-3.3 0-5.8 2.4-5.8 5.2 0 1.6 1.2 2.8 2.9 2.8 1.2 0 2-.5 2.9-.5s1.7.5 2.9.5c1.7 0 2.9-1.2 2.9-2.8 0-2.8-2.5-5.2-5.8-5.2z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span>
            <span className="brand-name">PetCare</span>
            <span className="brand-tag">MVP Web v2.0</span>
          </span>
        </button>

        <nav className="main-nav" aria-label="Navegación principal del sistema">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-btn ${activeView === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="top-actions">
          <span className="role-pill" data-testid="active-role-pill">
            {userRole}
          </span>
          <button
            type="button"
            className={`btn-outline-sm ${mobilePreview ? 'active' : ''}`}
            onClick={onToggleMobile}
            aria-pressed={mobilePreview}
          >
            {mobilePreview ? 'Vista Desktop' : 'Vista 360px'}
          </button>
        </div>
      </div>
    </header>
  );
}
