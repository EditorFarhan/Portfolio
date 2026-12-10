import React from 'react';
import { render } from '@testing-library/react';
import {
  AboutSkeleton,
  ExperienceSkeleton,
  ProjectsSkeleton,
  ContactSkeleton,
} from '../components/skeletons/Skeletons';

describe('Section Skeletons', () => {
  test('renders AboutSkeleton with aria-hidden and 3 stat card placeholders', () => {
    const { container } = render(<AboutSkeleton />);
    const section = container.querySelector('#about-skeleton');

    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('.about-skeleton-card')).toHaveLength(3);
  });

  test('renders ExperienceSkeleton with aria-hidden and 6 skill item placeholders', () => {
    const { container } = render(<ExperienceSkeleton />);
    const section = container.querySelector('#experience-skeleton');

    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('.experience-skeleton-item')).toHaveLength(6);
  });

  test('renders ProjectsSkeleton with aria-hidden, 3 filter tabs, and 3 card placeholders', () => {
    const { container } = render(<ProjectsSkeleton />);
    const section = container.querySelector('#projects-skeleton');

    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('.projects-skeleton-tab')).toHaveLength(3);
    expect(container.querySelectorAll('.projects-skeleton-card')).toHaveLength(3);
  });

  test('renders ContactSkeleton with aria-hidden and 3 contact option placeholders', () => {
    const { container } = render(<ContactSkeleton />);
    const section = container.querySelector('#contact-skeleton');

    expect(section).toBeInTheDocument();
    expect(section).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('.contact-skeleton-option')).toHaveLength(3);
  });
});
