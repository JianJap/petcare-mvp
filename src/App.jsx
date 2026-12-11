import React, { useState, useEffect } from 'react';
import {
  INITIAL_BOOKINGS,
  INITIAL_PROVIDERS,
  INITIAL_PROVIDER_SERVICES,
  INITIAL_SLOTS
} from './data/mockData';
import {
  clearPersistedState,
  loadPersistedState,
  savePersistedState
} from './utils/storageUtils';
import Navbar from './components/Navbar';
import CatalogView from './components/CatalogView';
import BookingView from './components/BookingView';
import AuthView from './components/AuthView';
import AgendaDashboard from './components/AgendaDashboard';
import ReportsView from './components/ReportsView';

const DEFAULT_PERSISTED = {
  bookings: INITIAL_BOOKINGS,
  slots: INITIAL_SLOTS,
  providerServices: INITIAL_PROVIDER_SERVICES
};

/**
 * Componente raíz del MVP PetCare: orquesta navegación, persistencia y adaptación responsiva 360px.
 */
export default function App({ initialView = 'catalogo' }) {
  const [activeView, setActiveView] = useState(initialView);
  const [selectedProvider, setSelectedProvider] = useState(INITIAL_PROVIDERS[0]);
  const [userRole, setUserRole] = useState('Rol: Tutor (Valentina)');
  const [mobilePreview, setMobilePreview] = useState(false);

  const [persisted, setPersisted] = useState(() => loadPersistedState(DEFAULT_PERSISTED));

  useEffect(() => {
    savePersistedState(persisted);
  }, [persisted]);

  const handleSelectProvider = (provider) => {
    setSelectedProvider(provider);
    setActiveView('reserva');
  };

  const handleConfirmBooking = (newBooking) => {
    setPersisted((prev) => ({
      ...prev,
      bookings: [newBooking, ...prev.bookings],
      slots: prev.slots.map((s) =>
        s.time === newBooking.time ? { ...s, status: 'busy' } : s
      )
    }));
  };

  const handleSimulateCollision = (slotTime) => {
    setPersisted((prev) => ({
      ...prev,
      slots: prev.slots.map((s) => (s.time === slotTime ? { ...s, status: 'busy' } : s))
    }));
  };

  const handleCancelBooking = (bookingId) => {
    setPersisted((prev) => {
      const target = prev.bookings.find((b) => b.id === bookingId);
      return {
        ...prev,
        bookings: prev.bookings.map((b) =>
          b.id === bookingId ? { ...b, status: 'Cancelada' } : b
        ),
        slots: target
          ? prev.slots.map((s) => (s.time === target.time ? { ...s, status: 'free' } : s))
          : prev.slots
      };
    });
  };

  const handleUpdateBookingStatus = (bookingId, nextStatus) => {
    setPersisted((prev) => ({
      ...prev,
      bookings: prev.bookings.map((b) =>
        b.id === bookingId ? { ...b, status: nextStatus } : b
      )
    }));
  };

  const handleAddService = (service) => {
    setPersisted((prev) => ({
      ...prev,
      providerServices: [...prev.providerServices, service]
    }));
  };

  const handleDeleteService = (serviceId) => {
    setPersisted((prev) => ({
      ...prev,
      providerServices: prev.providerServices.filter((s) => s.id !== serviceId)
    }));
  };

  const handleToggleSlot = (slotTime) => {
    setPersisted((prev) => ({
      ...prev,
      slots: prev.slots.map((s) =>
        s.time === slotTime
          ? { ...s, status: s.status === 'busy' ? 'free' : 'busy' }
          : s
      )
    }));
  };

  const handleResetDemoData = () => {
    clearPersistedState();
    setPersisted(DEFAULT_PERSISTED);
  };

  const handleAuthSuccess = (roleLabel, nextView) => {
    setUserRole(roleLabel);
    setActiveView(nextView);
  };

  return (
    <div>
      <Navbar
        activeView={activeView}
        onNavigate={setActiveView}
        userRole={userRole}
        mobilePreview={mobilePreview}
        onToggleMobile={() => setMobilePreview((v) => !v)}
      />

      <main className={`app-shell ${mobilePreview ? 'mobile-sim' : ''}`}>
        {activeView === 'catalogo' && (
          <CatalogView
            providers={INITIAL_PROVIDERS}
            onSelectProvider={handleSelectProvider}
          />
        )}

        {activeView === 'reserva' && (
          <BookingView
            provider={selectedProvider}
            slots={persisted.slots}
            bookings={persisted.bookings}
            onBackToCatalog={() => setActiveView('catalogo')}
            onConfirmBooking={handleConfirmBooking}
            onSimulateCollision={handleSimulateCollision}
            onCancelBooking={handleCancelBooking}
          />
        )}

        {activeView === 'auth' && <AuthView onAuthSuccess={handleAuthSuccess} />}

        {activeView === 'agenda' && (
          <AgendaDashboard
            bookings={persisted.bookings}
            slots={persisted.slots}
            providerServices={persisted.providerServices}
            onUpdateBookingStatus={handleUpdateBookingStatus}
            onAddService={handleAddService}
            onDeleteService={handleDeleteService}
            onToggleSlot={handleToggleSlot}
          />
        )}

        {activeView === 'reportes' && (
          <ReportsView
            bookings={persisted.bookings}
            slots={persisted.slots}
            onResetDemoData={handleResetDemoData}
          />
        )}
      </main>

      <footer className="app-footer">
        <span>
          <strong>PetCare MVP</strong> — Implementación Frontend (React + Vite) basada en Figma y
          Design Thinking
        </span>
        <span>Autor: Andrés Darío Rodríguez Dacuara • Corporación Universitaria Iberoamericana</span>
      </footer>
    </div>
  );
}
