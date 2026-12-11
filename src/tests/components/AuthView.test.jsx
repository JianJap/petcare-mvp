import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AuthView from '../../components/AuthView';

describe('AuthView - Pruebas de Componente', () => {
  it('permite alternar entre login y registro y validar credenciales', async () => {
    const user = userEvent.setup();
    const onAuthSuccess = vi.fn();
    render(<AuthView onAuthSuccess={onAuthSuccess} />);

    await user.click(screen.getByRole('button', { name: 'Crear Cuenta' }));
    await user.clear(screen.getByLabelText(/Contraseña/i));
    await user.type(screen.getByLabelText(/Contraseña/i), '12');
    await user.click(screen.getByRole('button', { name: /Registrar Perfil/i }));
    expect(screen.getByText(/mínimo 6 caracteres/i)).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Contraseña/i), '3456');
    await user.selectOptions(screen.getByLabelText(/Tipo de perfil/i), 'Tutor');
    await user.click(screen.getByRole('button', { name: /Registrar Perfil/i }));
    expect(onAuthSuccess).toHaveBeenCalledWith('Rol: Tutor (Julián)', 'catalogo');
  });
});
