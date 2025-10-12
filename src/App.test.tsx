import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
test('clicking Roll shows a number', async () => {
  render(<App />);
  const btn = screen.getByRole('button', { name: /roll/i });
  await userEvent.click(btn);
  // It should show "Value: <something>" not "—"
  expect(screen.getByText(/Value:/)).not.toHaveTextContent('—');
});
