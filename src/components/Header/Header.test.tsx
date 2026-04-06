import React from 'react';
import { render, screen } from '@testing-library/react';
import Header from './Header';

test('renders Header component', () => {
  render(<Header />);
  const headerElement = screen.getByRole('banner');
  expect(headerElement).toBeInTheDocument();
});

test('renders the correct header title', () => {
  render(<Header />);
  const titleElement = screen.getByText(/header title/i);
  expect(titleElement).toBeInTheDocument();
});