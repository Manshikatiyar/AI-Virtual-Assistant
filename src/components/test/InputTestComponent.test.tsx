import { render, screen } from '@testing-library/react';
import InputTestComponent from './InputTestComponent';

test('renders InputTestComponent', () => {
  render(<InputTestComponent />);
  const inputElement = screen.getByPlaceholderText(/test typing here/i);
  expect(inputElement).toBeInTheDocument();
});