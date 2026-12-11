import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import StatusBadge from '../../components/StatusBadge';

describe('StatusBadge - Pruebas de Componente', () => {
  it('renderiza estados con texto e ícono accesible WCAG AA', () => {
    const { rerender } = render(<StatusBadge status="Pendiente" />);
    expect(screen.getByTestId('status-badge-Pendiente')).toHaveTextContent('Pendiente');

    rerender(<StatusBadge status="Confirmada" />);
    expect(screen.getByTestId('status-badge-Confirmada')).toHaveTextContent('✓ Confirmada');

    rerender(<StatusBadge status="Completada" />);
    expect(screen.getByTestId('status-badge-Completada')).toHaveTextContent('★ Completada');

    rerender(<StatusBadge status="Cancelada" />);
    expect(screen.getByTestId('status-badge-Cancelada')).toHaveTextContent('✕ Cancelada');
  });
});
