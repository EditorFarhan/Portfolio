import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../App';

jest.mock('react-player/youtube', () => {
  return function MockReactPlayer({ url }) {
    return <div data-testid="mock-react-player" data-url={url} />;
  };
});

describe('App', () => {
  test('renders Header and Navbar immediately and loads all lazy sections', async () => {
    render(<App />);

    // Eagerly rendered above-the-fold sections
    expect(screen.getByRole('heading', { name: /Hello, I'm Farhan Anwar/i })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /Main Navigation/i })).toBeInTheDocument();

    // Wait for all React.lazy sections to resolve cleanly
    expect(await screen.findByRole('heading', { name: /About Me/i })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: /My Experience/i })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: /Portfolio & Projects/i })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: /Contact Me/i })).toBeInTheDocument();
  });

  test('passes configured short-form and long-form project data to Projects', async () => {
    render(<App />);

    expect(await screen.findByRole('button', { name: /All Projects \(9\)/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Shorts & Reels \(3\)/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Long Form \(6\)/i })).toBeInTheDocument();
    expect(screen.getAllByTestId('mock-react-player')).toHaveLength(9);
  });
});
