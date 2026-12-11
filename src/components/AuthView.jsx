import React, { useState } from 'react';
import { validateAuthCredentials } from '../utils/bookingUtils';

/**
 * Módulo de Login y Registro Diferenciado por Rol (RF-07 / RNF-02).
 */
export default function AuthView({ onAuthSuccess }) {
  const [mode, setMode] = useState('login');
  const [roleType, setRoleType] = useState('Prestador');
  const [fullName, setFullName] = useState('Julián Rodríguez');
  const [email, setEmail] = useState('julian.estilista@petcare.co');
  const [password, setPassword] = useState('PetCare2026*');
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateAuthCredentials({
      email,
      password,
      fullName,
      isRegister: mode === 'register'
    });
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    const label =
      roleType === 'Prestador'
        ? `Rol: Prestador (${fullName.split(' ')[0] || 'Julián'})`
        : `Rol: Tutor (${fullName.split(' ')[0] || 'Valentina'})`;

    setFeedback(
      mode === 'login'
        ? `Sesión iniciada correctamente como ${roleType}. Redirigiendo a tu panel operativo.`
        : `Cuenta de ${roleType} registrada exitosamente.`
    );
    onAuthSuccess(label, roleType === 'Prestador' ? 'agenda' : 'catalogo');
  };

  return (
    <section aria-labelledby="auth-heading">
      <div className="eyebrow">MÓDULO DE ACCESO Y REGISTRO (RF-07 • RNF-02)</div>
      <h1 id="auth-heading" style={{ fontSize: 22, marginBottom: 14 }}>
        Autenticación Segura y Registro Diferenciado
      </h1>

      <div className="grid-2">
        <form className="card" onSubmit={handleSubmit} noValidate>
          <div className="tab-row">
            <button
              type="button"
              className={`tab-btn ${mode === 'login' ? 'active' : ''}`}
              onClick={() => {
                setMode('login');
                setErrors({});
                setFeedback('');
              }}
            >
              Iniciar Sesión
            </button>
            <button
              type="button"
              className={`tab-btn ${mode === 'register' ? 'active' : ''}`}
              onClick={() => {
                setMode('register');
                setErrors({});
                setFeedback('');
              }}
            >
              Crear Cuenta
            </button>
          </div>

          <div className="field-group">
            <label htmlFor="auth-role">Tipo de perfil</label>
            <select
              id="auth-role"
              className="field-input"
              value={roleType}
              onChange={(e) => setRoleType(e.target.value)}
            >
              <option value="Prestador">Prestador de Servicios (Veterinario / Estilista / Paseo)</option>
              <option value="Tutor">Tutor de Mascota</option>
            </select>
          </div>

          {mode === 'register' && (
            <div className="field-group">
              <label htmlFor="auth-fullname">Nombre completo</label>
              <input
                id="auth-fullname"
                className={`field-input ${errors.fullName ? 'input-error' : ''}`}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
              {errors.fullName && <span className="error-msg">{errors.fullName}</span>}
            </div>
          )}

          <div className="field-group">
            <label htmlFor="auth-email">Correo electrónico</label>
            <input
              id="auth-email"
              type="email"
              className={`field-input ${errors.email ? 'input-error' : ''}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className="field-group">
            <label htmlFor="auth-password">Contraseña (mínimo 6 caracteres)</label>
            <input
              id="auth-password"
              type="password"
              className={`field-input ${errors.password ? 'input-error' : ''}`}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && <span className="error-msg">{errors.password}</span>}
          </div>

          <button type="submit" className="btn-indigo w-full">
            {mode === 'login' ? 'Ingresar al Sistema' : 'Registrar Perfil'}
          </button>

          {feedback && (
            <div className="alert-success" role="status">
              {feedback}
            </div>
          )}
        </form>

        <div className="card">
          <div className="card-head">
            <h2>Seguridad y Fricción Cero (Design Thinking)</h2>
            <span className="badge-teal">RNF-02</span>
          </div>
          <p className="muted">
            De acuerdo con las pruebas de usabilidad del prototipo, los tutores no están obligados a
            crear una cuenta para reservar su primer servicio (HU-02), reduciendo la fricción en
            un 35%.
          </p>
          <ul className="muted" style={{ paddingLeft: 18, lineHeight: 1.7 }}>
            <li>
              <strong>Tutores:</strong> registro opcional tras la reserva para consultar historial de
              comprobantes.
            </li>
            <li>
              <strong>Prestadores:</strong> acceso autenticado para administrar agenda cronológica,
              tarifas transparentes y franjas horarias.
            </li>
            <li>
              <strong>Modo MVP Frontend:</strong> validación local en cliente con persistencia de rol
              en sesión sin requerir servidor externo.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
