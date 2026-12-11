import React, { useState, useMemo } from 'react';
import { filterProviders, formatCop } from '../utils/bookingUtils';

/**
 * Módulo de Catálogo Público y Búsqueda Filtrada (HU-01 / RF-01).
 */
export default function CatalogView({ providers, onSelectProvider }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Todas');
  const [zone, setZone] = useState('Todas');
  const [mode, setMode] = useState('Todas');

  const filtered = useMemo(
    () => filterProviders(providers, { query, category, zone, mode }),
    [providers, query, category, zone, mode]
  );

  const resetFilters = () => {
    setQuery('');
    setCategory('Todas');
    setZone('Todas');
    setMode('Todas');
  };

  return (
    <section aria-labelledby="catalog-heading">
      <div className="hero-banner">
        <div>
          <span className="hero-eyebrow">HU-01 / RF-01 • BÚSQUEDA Y TRANSPARENCIA EN TARIFAS</span>
          <h1 id="catalog-heading">Encuentra el mejor cuidado para tu mascota en Bogotá</h1>
          <p className="hero-sub">
            Compara tarifas totales visibles desde el primer clic, disponibilidad en tiempo real y
            reserva en menos de 2 minutos sin crear contraseña previa.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-box">
            <strong>{providers.length} Aliados</strong>
            <span>Perfiles verificados</span>
          </div>
          <div className="stat-box">
            <strong>100% COP</strong>
            <span>Sin cargos ocultos</span>
          </div>
        </div>
      </div>

      <div className="card filter-bar" role="search" aria-label="Filtros del catálogo de servicios">
        <div className="field-group">
          <label htmlFor="search-query">Servicio o proveedor</label>
          <input
            id="search-query"
            className="field-input"
            type="text"
            placeholder="Ej. baño medicado, Julián, consulta..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="filter-category">Categoría</label>
          <select
            id="filter-category"
            className="field-input"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Todas">Todas</option>
            <option value="Peluquería">Peluquería</option>
            <option value="Veterinaria">Veterinaria</option>
            <option value="Paseo">Paseo</option>
            <option value="Guardería">Guardería</option>
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="filter-zone">Zona / Localidad</label>
          <select
            id="filter-zone"
            className="field-input"
            value={zone}
            onChange={(e) => setZone(e.target.value)}
          >
            <option value="Todas">Todas</option>
            <option value="Norte">Norte</option>
            <option value="Chapinero">Chapinero</option>
            <option value="Usaquén">Usaquén</option>
            <option value="Suba">Suba</option>
          </select>
        </div>

        <div className="field-group">
          <label htmlFor="filter-mode">Modalidad</label>
          <select
            id="filter-mode"
            className="field-input"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
          >
            <option value="Todas">Todas</option>
            <option value="A domicilio">A domicilio</option>
            <option value="En local">En local</option>
          </select>
        </div>

        <button type="button" className="btn-secondary" onClick={resetFilters}>
          Restablecer filtros
        </button>
      </div>

      <div className="results-meta">
        <span className="muted" data-testid="catalog-results-count">
          Mostrando <strong>{filtered.length}</strong> de {providers.length} prestadores disponibles
        </span>
        <span className="badge-teal">Tarifas finales garantizadas (COP)</span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state" role="status">
          <h2>No se encontraron servicios disponibles para esta combinación</h2>
          <p className="muted">
            Intenta ampliar la localidad o restablecer los filtros activos para explorar todos los
            aliados disponibles.
          </p>
          <button type="button" className="btn-primary" onClick={resetFilters}>
            Restablecer filtros
          </button>
        </div>
      ) : (
        <div className="provider-grid">
          {filtered.map((provider) => (
            <article key={provider.id} className="card provider-card">
              <div>
                <div className="provider-top">
                  <span className="badge-teal">{provider.category}</span>
                  <span className="badge-amber">
                    ★ {provider.rating} ({provider.reviews})
                  </span>
                </div>
                <h2 className="provider-title" style={{ marginTop: 10 }}>
                  {provider.name}
                </h2>
                <p className="muted" style={{ margin: '4px 0 8px' }}>
                  {provider.service}
                </p>
                <p className="muted-sm" style={{ margin: 0 }}>
                  Zona {provider.zone} • {provider.mode} • {provider.duration}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 10,
                  borderTop: '1px solid #E2E8F0',
                  paddingTop: 12
                }}
              >
                <div>
                  <span className="provider-price">{formatCop(provider.price)}</span>
                  <div className="muted-sm">{provider.nextSlot}</div>
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => onSelectProvider(provider)}
                >
                  Ver agenda y reservar
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
