import React, { useRef, useState } from 'react'
import './contact.css'
import { MdEmail } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs
      .sendForm('service_4rn48lv', 'template_69zhhwr', form.current, {
        publicKey: 'IGn4gLbcUDne7W4sq',
      })
      .then(
        () => {
          setStatus('success');
          if (form.current) {
            form.current.reset();
          }
          setTimeout(() => setStatus('idle'), 5000);
        },
        (error) => {
          console.error('Email error:', error.text);
          setStatus('error');
          setTimeout(() => setStatus('idle'), 5000);
        },
      );
  }

  return (
    <section id='contact'>
      <h5>Get In Touch</h5>
      <h2>Contact Me</h2>

      <div className="container contact__container">
        <div className='contact__options'>
          <article className='contact__option'>
            <MdEmail className='contact__option-icon'/>
            <h4>Email</h4>
            <h5>editorfarhan007@gmail.com</h5>
            <a href="mailto:editorfarhan007@gmail.com" target="_blank" rel="noreferrer">
              Send an Email
            </a>
          </article>

          <article className='contact__option'>
            <FaWhatsapp className='contact__option-icon'/>
            <h4>WhatsApp</h4>
            <h5>+91 8789691394</h5>
            <a href="https://wa.me/918789691394" target="_blank" rel="noreferrer">
              Chat on WhatsApp
            </a>
          </article>

          <article className='contact__option'>
            <FaSquareInstagram className='contact__option-icon'/>
            <h4>Instagram</h4>
            <h5>@editor_farhan7</h5>
            <a href="https://instagram.com/editor_farhan7" target="_blank" rel="noreferrer">
              Direct Message
            </a>
          </article>
        </div>

        <form ref={form} onSubmit={sendEmail}>
          <input type="text" name='name' placeholder='Your Full Name' required />
          <input type="email" name='email' placeholder='Your Email Address' required />
          <textarea name='message' rows='6' placeholder='Tell me about your project, timeline, and video goals...' required></textarea>
          
          <button 
            type='submit' 
            className='btn btn-primary' 
            disabled={status === 'sending'}
          >
            {status === 'sending' ? 'Sending Message...' : 'Send Message'}
          </button>

          {status === 'success' && (
            <div className="form-feedback success">
              ✓ Message sent successfully! I will get back to you shortly.
            </div>
          )}

          {status === 'error' && (
            <div className="form-feedback error">
              ✕ Failed to send message. Please reach out directly via WhatsApp or email.
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

export default Contact
