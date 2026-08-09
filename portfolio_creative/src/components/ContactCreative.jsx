import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const SOCIALS = [
  { label: 'LinkedIn', handle: 'muhammad-arslan', url: 'https://linkedin.com/in/muhammad-arslan' },
  { label: 'ASME NUTECH', handle: '@asmenutech', url: '#' },
  { label: 'Campus Crew', handle: '@thecampuscrew3', url: '#' },
];

export default function ContactCreative() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    scope: 'Video Editing',
    message: '',
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const openMailto = () => {
    const subject = encodeURIComponent(`${form.scope} — from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nScope: ${form.scope}\n\n${form.message}`
    );
    window.location.href = `mailto:muhammadarslanpro08@gmail.com?subject=${subject}&body=${body}`;
    setStatus('success');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      openMailto();
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.scope,
          message: form.message,
          to_email: 'muhammadarslanpro08@gmail.com',
        },
        publicKey
      );
      setStatus('success');
      setForm((f) => ({ ...f, name: '', email: '', message: '' }));
    } catch (err) {
      console.error('Email dispatch error:', err);
      setStatus('error');
    }
  };

  return (
    <section className="contact" id="contact">
      <h2 className="section-title">Start a project</h2>

      <div className="contact-grid">
        <aside className="contact-sidebar">
          <h2>Muhammad Arslan</h2>
          <ul>
            <li>
              <strong>Location</strong>
              <div>Rawalpindi, Punjab, Pakistan</div>
            </li>
            <li>
              <strong>Email</strong>
              <div>
                <a href="mailto:muhammadarslanpro08@gmail.com">
                  muhammadarslanpro08@gmail.com
                </a>
              </div>
            </li>
            <li>
              <strong>Phone</strong>
              <div>
                <a href="tel:0312-5194994">0312-5194994</a>
              </div>
            </li>
            <li>
              <strong>Socials</strong>
              <div style={{ marginTop: '0.35rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
                    {s.handle}
                  </a>
                ))}
              </div>
            </li>
          </ul>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send a brief</h2>
          <input
            name="name"
            type="text"
            placeholder="Your name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Your email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <select name="scope" value={form.scope} onChange={handleChange}>
            <option>Video Editing</option>
            <option>Motion Graphics</option>
            <option>Color Grading</option>
            <option>Full Collaboration</option>
          </select>
          <textarea
            name="message"
            placeholder="Tell me about your video project…"
            value={form.message}
            onChange={handleChange}
            required
            rows={5}
          />
          <button type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send Email Directly'}
          </button>
          {status === 'success' && (
            <p className="status success">Email sent successfully. I’ll be in touch.</p>
          )}
          {status === 'error' && (
            <p className="status error">
              Could not send. Please email directly at{' '}
              <a href="mailto:muhammadarslanpro08@gmail.com">muhammadarslanpro08@gmail.com</a>.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
