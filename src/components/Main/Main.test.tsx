import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Main from './Main';

test('renders Main component with welcome text', () => {
  render(<Main />);
  const welcomeElement = screen.getByText(/Welcome to the Main Content/i);
  expect(welcomeElement).toBeInTheDocument();
});

test('increments counter on button click', () => {
  render(<Main />);
  const buttonElement = screen.getByRole('button');
  fireEvent.click(buttonElement);
  expect(buttonElement).toHaveTextContent('Click Me: 1');
});