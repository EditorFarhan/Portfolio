import React from 'react';
import { render, screen } from '@testing-library/react';
import Experience from '../components/experience/Experience';

describe('Experience', () => {
  test('renders section headings', () => {
    render(<Experience />);

    expect(screen.getByText(/Skills & Tools/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /My Experience/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: /Video Editing & Post-Production/i })
    ).toBeInTheDocument();
  });

  test('renders all six video editing skills and proficiency levels', () => {
    render(<Experience />);

    const expectedSkills = [
      'Adobe Premiere Pro',
      'After Effects & Motion Graphics',
      'Sound Design & Audio Mixing',
      'Color Grading (Lumetri / Log)',
      'Fast-Paced Hook & Retention Editing',
      'Short-Form Reels, TikTok & Shorts',
    ];

    expectedSkills.forEach((skillTitle) => {
      expect(screen.getByRole('heading', { level: 4, name: skillTitle })).toBeInTheDocument();
    });

    expect(screen.getByText('Advanced / Master')).toBeInTheDocument();
    expect(screen.getAllByText('Experienced')).toHaveLength(3);
    expect(screen.getAllByText('Specialist')).toHaveLength(2);
  });
});
