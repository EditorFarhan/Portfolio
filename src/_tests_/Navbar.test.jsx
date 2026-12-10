import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Navbar from '../components/navbar/Navbar';

describe('Navbar', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true });
  });

  test('renders all navigation links with accessible labels and Home active by default', () => {
    render(<Navbar />);

    expect(screen.getByRole('navigation', { name: /Main Navigation/i })).toBeInTheDocument();

    const homeLink = screen.getByRole('link', { name: 'Home' });
    const aboutLink = screen.getByRole('link', { name: 'About' });
    const experienceLink = screen.getByRole('link', { name: 'Experience' });
    const projectsLink = screen.getByRole('link', { name: 'Projects' });
    const contactLink = screen.getByRole('link', { name: 'Contact' });

    expect(homeLink).toHaveAttribute('href', '#home');
    expect(aboutLink).toHaveAttribute('href', '#about');
    expect(experienceLink).toHaveAttribute('href', '#experience');
    expect(projectsLink).toHaveAttribute('href', '#projects');
    expect(contactLink).toHaveAttribute('href', '#contact');

    expect(homeLink).toHaveClass('active');
    expect(aboutLink).not.toHaveClass('active');
  });

  test('updates active link when clicking each navigation item', () => {
    render(<Navbar />);

    const navItems = ['About', 'Experience', 'Projects', 'Contact', 'Home'];
    navItems.forEach((label) => {
      const link = screen.getByRole('link', { name: label });
      fireEvent.click(link);
      expect(link).toHaveClass('active');
    });
  });

  test('updates active link on window scroll based on section positions', () => {
    const sections = [
      { id: 'home', top: 0 },
      { id: 'about', top: 700 },
      { id: 'experience', top: 1400 },
      { id: 'projects', top: 2100 },
      { id: 'contact', top: 2900 },
    ];

    sections.forEach(({ id, top }) => {
      const el = document.createElement('section');
      el.id = id;
      Object.defineProperty(el, 'offsetTop', { value: top, configurable: true });
      document.body.appendChild(el);
    });

    render(<Navbar />);

    // Scroll into Projects section (offsetTop 2100 - 200 = 1900)
    Object.defineProperty(window, 'scrollY', { value: 2000, writable: true });
    fireEvent.scroll(window);
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveClass('active');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveClass('active');

    // Scroll into Contact section (offsetTop 2900 - 200 = 2700)
    Object.defineProperty(window, 'scrollY', { value: 2800, writable: true });
    fireEvent.scroll(window);
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveClass('active');
    expect(screen.getByRole('link', { name: 'Projects' })).not.toHaveClass('active');
  });

  test('removes scroll event listener on unmount', () => {
    const removeEventListenerSpy = jest.spyOn(window, 'removeEventListener');
    const { unmount } = render(<Navbar />);

    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    removeEventListenerSpy.mockRestore();
  });
});
