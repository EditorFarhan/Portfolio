import React from 'react';
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react';
import emailjs from '@emailjs/browser';
import Contact from '../components/contact/Contact';

jest.mock('@emailjs/browser', () => ({
  sendForm: jest.fn(),
}));

describe('Contact', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('renders section headings and all contact channel links', () => {
    render(<Contact />);

    expect(screen.getByText(/Get In Touch/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Contact Me/i })).toBeInTheDocument();

    const emailLink = screen.getByRole('link', { name: /Send an Email/i });
    expect(emailLink).toHaveAttribute('href', 'mailto:editorfarhan007@gmail.com');
    expect(emailLink).toHaveAttribute('target', '_blank');
    expect(emailLink).toHaveAttribute('rel', 'noreferrer');

    const whatsappLink = screen.getByRole('link', { name: /Chat on WhatsApp/i });
    expect(whatsappLink).toHaveAttribute('href', 'https://wa.me/918789691394');

    const instagramLink = screen.getByRole('link', { name: /Direct Message/i });
    expect(instagramLink).toHaveAttribute('href', 'https://instagram.com/editor_farhan7');
  });

  test('submits the form, shows sending state, displays success feedback, resets fields, and clears status', async () => {
    jest.useFakeTimers();

    let resolveSend;
    emailjs.sendForm.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveSend = resolve;
        })
    );

    render(<Contact />);

    const nameInput = screen.getByPlaceholderText(/Your Full Name/i);
    const emailInput = screen.getByPlaceholderText(/Your Email Address/i);
    const messageInput = screen.getByPlaceholderText(/Tell me about your project/i);
    const submitButton = screen.getByRole('button', { name: /Send Message/i });

    fireEvent.change(nameInput, { target: { value: 'Alex Client' } });
    fireEvent.change(emailInput, { target: { value: 'alex@example.com' } });
    fireEvent.change(messageInput, { target: { value: 'Need a YouTube video edited.' } });
    fireEvent.submit(submitButton.closest('form'));

    // Pending state
    expect(screen.getByRole('button', { name: /Sending Message.../i })).toBeDisabled();
    expect(emailjs.sendForm).toHaveBeenCalledTimes(1);
    expect(emailjs.sendForm).toHaveBeenCalledWith(
      'service_4rn48lv',
      'template_69zhhwr',
      expect.any(HTMLFormElement),
      { publicKey: 'IGn4gLbcUDne7W4sq' }
    );

    // Resolve emailjs promise
    await act(async () => {
      resolveSend({ status: 200, text: 'OK' });
    });

    await waitFor(() => {
      expect(screen.getByText(/Message sent successfully!/i)).toBeInTheDocument();
    });

    // Form is reset and button re-enabled
    expect(nameInput).toHaveValue('');
    expect(emailInput).toHaveValue('');
    expect(messageInput).toHaveValue('');
    expect(screen.getByRole('button', { name: /Send Message/i })).toBeEnabled();

    // Feedback clears after 5 seconds
    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(screen.queryByText(/Message sent successfully!/i)).not.toBeInTheDocument();
  });

  test('displays error feedback when emailjs fails and clears after timeout', async () => {
    jest.useFakeTimers();
    const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    emailjs.sendForm.mockRejectedValueOnce({ text: 'Network failure' });

    render(<Contact />);

    fireEvent.change(screen.getByPlaceholderText(/Your Full Name/i), {
      target: { value: 'Alex Client' },
    });
    fireEvent.change(screen.getByPlaceholderText(/Your Email Address/i), {
      target: { value: 'alex@example.com' },
    });
    fireEvent.change(screen.getByPlaceholderText(/Tell me about your project/i), {
      target: { value: 'Hello!' },
    });
    fireEvent.submit(screen.getByRole('button', { name: /Send Message/i }).closest('form'));

    await waitFor(() => {
      expect(screen.getByText(/Failed to send message/i)).toBeInTheDocument();
    });

    expect(consoleErrorSpy).toHaveBeenCalledWith('Email error:', 'Network failure');
    expect(screen.getByRole('button', { name: /Send Message/i })).toBeEnabled();

    act(() => {
      jest.advanceTimersByTime(5000);
    });
    expect(screen.queryByText(/Failed to send message/i)).not.toBeInTheDocument();

    consoleErrorSpy.mockRestore();
  });
});
