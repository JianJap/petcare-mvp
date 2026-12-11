import React from 'react';
import { USABILITY_METRICS_DATA } from '../data/mockData';
import { computeOperationalKpis, formatCop } from '../utils/bookingUtils';

/**
 * Módulo de Reportes Operativos e Indicadores de Usabilidad del MVP.
 */
export default function ReportsView({ bookings, slots, onResetDemoData }) {
  const kpis = computeOperationalKpis(bookings, slots);

  const confirmRatio = kpis.total ? Math.round((kpis.confirmed / kpis.total) * 100) : 0;
  const completedRatio = kpis.total ? Math.round((kpis.completed / kpis.total) * 100) : 0;
  const pendingRatio = kpis.total ? Math.round((kpis.pending / kpis.total) * 100) : 0;

  return (
    <section aria-labelledby="reports-heading">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: 10,
          marginBottom: 14
        }}
      >
        <div>
          <div className="eyebrow">INDICADORES OPERATIVOS Y VALIDACIÓN DEL MVP</div>
          <h1 id="reports-heading" style={{ fontSize: 22 }}>
            Reportes de Operación y Pruebas de Usabilidad
          </h1>
        </div>
        <button type="button" className="btn-secondary" onClick={onResetDemoData}>
          Restablecer datos demo
        </button>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="muted-sm">Citas registradas</div>
          <div className="kpi-val" data-testid="kpi-total">
            {kpis.total}
          </div>
          <div className="badge-teal">Tiempo real desde localStorage</div>
        </div>
        <div className="kpi-card">
          <div className="muted-sm">Confirmadas / Completadas</div>
          <div className="kpi-val" data-testid="kpi-confirmed">
            {kpis.confirmed + kpis.completed}
          </div>
          <div className="muted-sm">Pendientes: {kpis.pending}</div>
        </div>
        <div className="kpi-card">
          <div className="muted-sm">Ingreso proyectado</div>
          <div className="kpi-val" data-testid="kpi-revenue">
            {formatCop(kpis.projectedRevenue)}
          </div>
          <div className="muted-sm">Excluye {kpis.canceled} cancelada(s)</div>
        </div>
        <div className="kpi-card">
          <div className="muted-sm">Ocupación de franjas hoy</div>
          <div className="kpi-val">{kpis.occupancyRate}%</div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${kpis.occupancyRate}%` }} />
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-head">
            <h2>Distribución por Estado de Reserva</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <div className="summary-row">
                <span>Confirmadas ({kpis.confirmed})</span>
                <strong>{confirmRatio}%</strong>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${confirmRatio}%`, background: '#16A34A' }} />
              </div>
            </div>
            <div>
              <div className="summary-row">
                <span>Completadas ({kpis.completed})</span>
                <strong>{completedRatio}%</strong>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${completedRatio}%`, background: '#2563EB' }} />
              </div>
            </div>
            <div>
              <div className="summary-row">
                <span>Pendientes ({kpis.pending})</span>
                <strong>{pendingRatio}%</strong>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${pendingRatio}%`, background: '#D97706' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-head">
            <h2>Resultados de Usabilidad (Sitio Desplegado)</h2>
            <span className="badge-teal">SUS: 90.2 / 100</span>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Escenario evaluado</th>
                <th>Éxito final</th>
                <th>Tiempo</th>
              </tr>
            </thead>
            <tbody>
              {USABILITY_METRICS_DATA.map((row) => (
                <tr key={row.task}>
                  <td>{row.task}</td>
                  <td>
                    <strong>{row.sprint2}</strong>
                  </td>
                  <td>{row.avgTime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
