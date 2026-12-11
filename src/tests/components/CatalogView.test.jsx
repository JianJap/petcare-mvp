import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CatalogView from '../../components/CatalogView';
import { INITIAL_PROVIDERS } from '../../data/mockData';

describe('CatalogView - Pruebas de Componente (HU-01)', () => {
  it('muestra todos los proveedores, permite filtrar y muestra estado vacío controlado', async () => {
    const user = userEvent.setup();
    const onSelectProvider = vi.fn();

    render(<CatalogView providers={INITIAL_PROVIDERS} onSelectProvider={onSelectProvider} />);

    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent('Mostrando 6 de 6');

    await user.selectOptions(screen.getByLabelText(/Categoría/i), 'Veterinaria');
    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent('Mostrando 2 de 6');

    await user.type(screen.getByLabelText(/Servicio o proveedor/i), 'inexistente');
    expect(
      screen.getByText('No se encontraron servicios disponibles para esta combinación')
    ).toBeInTheDocument();

    const resetBtns = screen.getAllByRole('button', { name: /Restablecer filtros/i });
    await user.click(resetBtns[0]);
    expect(screen.getByTestId('catalog-results-count')).toHaveTextContent('Mostrando 6 de 6');

    const bookButtons = screen.getAllByRole('button', { name: /Ver agenda y reservar/i });
    await user.click(bookButtons[0]);
    expect(onSelectProvider).toHaveBeenCalledWith(INITIAL_PROVIDERS[0]);
  });
});
