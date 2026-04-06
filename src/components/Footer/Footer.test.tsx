import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from './Footer';

test('renders Footer component', () => {
  render(<Footer />);
  const footerElement = screen.getByRole('contentinfo');
  expect(footerElement).toBeInTheDocument();
});

test('renders copyright text', () => {
  render(<Footer />);
  const copyrightElement = screen.getByText(/© 2026 My Project/i);
  expect(copyrightElement).toBeInTheDocument();
});