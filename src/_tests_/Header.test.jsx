import React from 'react';
import { render, screen } from '@testing-library/react';
import Header from '../components/header/Header';

describe('Header', () => {
  test('renders intro badge, main title, and subtitle', () => {
    render(<Header />);

    expect(screen.getByText(/Professional Video Editor & Storyteller/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /Hello, I'm Farhan Anwar/i })).toBeInTheDocument();
    expect(
      screen.getByText(/Transforming raw footage into compelling stories/i)
    ).toBeInTheDocument();
  });

  test('renders hero portrait with AVIF and WebP sources and high-priority img attributes', () => {
    const { container } = render(<Header />);

    const avifSource = container.querySelector('picture source[type="image/avif"]');
    const webpSource = container.querySelector('picture source[type="image/webp"]');
    expect(avifSource).toBeInTheDocument();
    expect(avifSource).toHaveAttribute('srcset');
    expect(webpSource).toBeInTheDocument();
    expect(webpSource).toHaveAttribute('srcset');

    const portrait = screen.getByAltText(/Farhan Anwar - Professional Video Editor/i);
    expect(portrait).toBeInTheDocument();
    expect(portrait).toHaveAttribute('loading', 'eager');
    expect(portrait).toHaveAttribute('fetchpriority', 'high');
    expect(portrait).toHaveAttribute('decoding', 'sync');
    expect(portrait).toHaveAttribute('width', '320');
    expect(portrait).toHaveAttribute('height', '400');
  });

  test('renders floating stats badges and CTA links', () => {
    render(<Header />);

    expect(screen.getByText('200+ Videos')).toBeInTheDocument();
    expect(screen.getByText('Delivered')).toBeInTheDocument();
    expect(screen.getByText('Shorts & Long')).toBeInTheDocument();
    expect(screen.getByText('YouTube & Reels')).toBeInTheDocument();

    expect(screen.getByRole('link', { name: /Download CV/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Let's Connect/i })).toBeInTheDocument();
  });
});
