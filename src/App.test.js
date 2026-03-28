import { render, screen } from '@testing-library/react';
import App from './App';

test('renders user list and filter', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /users/i })).toBeInTheDocument();
  expect(screen.getByLabelText(/filter by name/i)).toBeInTheDocument();
  expect(screen.getByText('Ana García')).toBeInTheDocument();
});
