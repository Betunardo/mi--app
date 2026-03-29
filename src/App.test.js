import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

beforeEach(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve([
          { id: 1, name: 'Ana García', email: 'ana@example.com' },
        ]),
    })
  );
});

afterEach(() => {
  jest.restoreAllMocks();
});

test('renders user list and filter', async () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole('heading', { name: /users/i })).toBeInTheDocument();
  expect(screen.getByLabelText(/filter by name/i)).toBeInTheDocument();

  await waitFor(() => {
    expect(screen.getByText('Ana García')).toBeInTheDocument();
  });
});
