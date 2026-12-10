import React from 'react';
import { render, screen } from '@testing-library/react';
import About from '../components/about/About';

describe('About', () => {
  test('renders section headings and bio content', () => {
    render(<About />);

    expect(screen.getByText(/Get to Know/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /About Me/i })).toBeInTheDocument();
    expect(
      screen.getByText(/Great videos do more than just look good/i)
    ).toBeInTheDocument();
  });

  test('renders lazy-loaded responsive picture with AVIF and WebP sources', () => {
    const { container } = render(<About />);

    expect(container.querySelector('picture source[type="image/avif"]')).toBeInTheDocument();
    expect(container.querySelector('picture source[type="image/webp"]')).toBeInTheDocument();

    const img = screen.getByAltText(/Farhan Anwar - Video Editor/i);
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).toHaveAttribute('decoding', 'async');
    expect(img).toHaveAttribute('width', '360');
    expect(img).toHaveAttribute('height', '360');
  });

  test('renders all three highlight stat cards and contact CTA', () => {
    render(<About />);

    expect(screen.getByText('Experience')).toBeInTheDocument();
    expect(screen.getByText('5+ Years Editing')).toBeInTheDocument();

    expect(screen.getByText('Clients')).toBeInTheDocument();
    expect(screen.getByText('10+ Worldwide')).toBeInTheDocument();

    expect(screen.getByText('Delivered')).toBeInTheDocument();
    expect(screen.getByText('200+ Videos')).toBeInTheDocument();

    const ctaLink = screen.getByRole('link', { name: /Let's Talk/i });
    expect(ctaLink).toHaveAttribute('href', '#contact');
  });
});
