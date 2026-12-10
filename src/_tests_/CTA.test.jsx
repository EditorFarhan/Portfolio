import React from 'react';
import { render, screen } from '@testing-library/react';
import CTA from '../components/header/CTA';

describe('CTA', () => {
  test('renders Download CV link with download attribute and resume href', () => {
    render(<CTA />);

    const downloadLink = screen.getByRole('link', { name: /Download CV/i });
    expect(downloadLink).toBeInTheDocument();
    expect(downloadLink).toHaveAttribute('download');
    expect(downloadLink.getAttribute('href')).toMatch(/resume_farhan\.PDF$/i);
  });

  test('renders Let\'s Connect link pointing to the contact section', () => {
    render(<CTA />);

    const connectLink = screen.getByRole('link', { name: /Let's Connect/i });
    expect(connectLink).toBeInTheDocument();
    expect(connectLink).toHaveAttribute('href', '#contact');
    expect(connectLink).toHaveClass('btn', 'btn-primary');
  });
});
