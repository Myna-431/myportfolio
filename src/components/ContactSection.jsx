import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import Reveal from './Reveal';
import Tilt3D from './Tilt3D';
import { IconCheck, IconGitHub, IconLinkedIn, IconMail, IconPhone, IconSend, IconSparkles } from './Icons';

export default function ContactSection() {
  const { profile } = portfolioData;
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sent
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill out your name, email, and message.');
      return;
    }
    setError('');
    setStatus('sent');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Contact</span>
            <h2 className="section-title">Let&apos;s Build Something Remarkable</h2>
            <p className="section-subtitle">
              Have an exciting project, engineering role, or collaboration in mind? Reach out directly or send a message below.
            </p>
          </div>
        </Reveal>

        <div className="contact-grid">
          {/* Left: Animated CTA & Direct Links */}
          <Reveal delay={80}>
            <Tilt3D intensity={7} scale={1.01} style={{ height: '100%' }}>
              <div className="contact-info-card glass-card">
                <div className="contact-cta-banner">
                  <div className="contact-cta-pill">
                    <IconSparkles size={15} />
                    <span>Open to New Opportunities</span>
                  </div>
                  <h3 className="contact-cta-heading">
                    Ready to turn ambitious ideas into polished digital products.
                  </h3>
                  <p className="contact-cta-copy">
                    Whether you&apos;re looking for a full-stack engineer to join your team or want to collaborate on a high-impact product, I&apos;d love to connect.
                  </p>
                </div>

                <div className="contact-links-stack">
                  <a href={`mailto:${profile.email}`} className="contact-link-item">
                    <div className="contact-link-icon">
                      <IconMail size={18} />
                    </div>
                    <div>
                      <span className="contact-link-label">Email</span>
                      <span className="contact-link-value">{profile.email}</span>
                    </div>
                  </a>

                  <a href={`tel:${profile.mobile}`} className="contact-link-item">
                    <div className="contact-link-icon">
                      <IconPhone size={18} />
                    </div>
                    <div>
                      <span className="contact-link-label">Mobile</span>
                      <span className="contact-link-value">{profile.mobile}</span>
                    </div>
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-link-item"
                  >
                    <div className="contact-link-icon">
                      <IconLinkedIn size={18} />
                    </div>
                    <div>
                      <span className="contact-link-label">LinkedIn</span>
                      <span className="contact-link-value">Connect professionally</span>
                    </div>
                  </a>

                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-link-item"
                  >
                    <div className="contact-link-icon">
                      <IconGitHub size={18} />
                    </div>
                    <div>
                      <span className="contact-link-label">GitHub</span>
                      <span className="contact-link-value">Explore repositories &amp; code</span>
                    </div>
                  </a>
                </div>
              </div>
            </Tilt3D>
          </Reveal>

          {/* Right: Interactive Form */}
          <Reveal delay={140}>
            <div className="contact-form-card glass-card">
              <h3 className="contact-form-title">Send a Direct Message</h3>

              {status === 'sent' ? (
                <div className="contact-success-box">
                  <div className="contact-success-icon">
                    <IconCheck size={24} />
                  </div>
                  <h4>Message Received</h4>
                  <p>
                    Thank you for reaching out. Your message has been queued—I&apos;ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setStatus('idle')}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-field">
                    <label htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Jane Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="jane@company.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-message">Message</label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder="Tell me about your project, role, or timeline..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  {error && <p className="form-error">{error}</p>}

                  <button type="submit" className="btn btn-primary contact-submit-btn">
                    <IconSend size={17} />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 28px;
          align-items: stretch;
        }

        .contact-info-card {
          padding: 32px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 28px;
          height: 100%;
        }

        .contact-cta-banner {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .contact-cta-pill {
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 13px;
          border-radius: 999px;
          background: rgba(45, 212, 191, 0.12);
          border: 1px solid rgba(45, 212, 191, 0.32);
          color: var(--accent-emerald);
          font-family: var(--font-mono);
          font-size: 0.76rem;
        }

        .contact-cta-heading {
          font-size: 1.48rem;
          font-weight: 700;
          line-height: 1.28;
          color: #ffffff;
        }

        .contact-cta-copy {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        .contact-links-stack {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .contact-link-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 14px 16px;
          border-radius: 14px;
          background: rgba(8, 10, 16, 0.72);
          border: 1px solid rgba(255, 255, 255, 0.09);
          transition: border-color 0.25s ease, transform 0.25s ease;
        }

        .contact-link-item:hover {
          border-color: rgba(45, 212, 191, 0.45);
          transform: translateX(5px);
        }

        .contact-link-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: rgba(45, 212, 191, 0.12);
          color: var(--accent-emerald);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .contact-link-label {
          display: block;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
        }

        .contact-link-value {
          display: block;
          font-size: 0.94rem;
          font-weight: 500;
          color: var(--text-primary);
          word-break: break-word;
          overflow-wrap: anywhere;
        }

        .contact-form-card {
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .contact-form-title {
          font-size: 1.3rem;
          font-weight: 700;
          color: #ffffff;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .form-field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .form-field label {
          font-size: 0.85rem;
          font-weight: 500;
          color: #cbd5e1;
        }

        .form-field input,
        .form-field textarea {
          width: 100%;
          padding: 13px 15px;
          border-radius: 12px;
          background: rgba(4, 7, 20, 0.75);
          border: 1px solid rgba(148, 163, 184, 0.2);
          color: #ffffff;
          font-family: var(--font-sans);
          font-size: 0.95rem;
          outline: none;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
          resize: vertical;
        }

        .form-field input:focus,
        .form-field textarea:focus {
          border-color: var(--accent-emerald);
          box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.16);
        }

        .form-error {
          font-size: 0.86rem;
          color: #f87171;
        }

        .contact-submit-btn {
          width: 100%;
          padding: 14px 24px;
        }

        .contact-success-box {
          padding: 32px 16px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 14px;
        }

        .contact-success-icon {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: rgba(45, 212, 191, 0.16);
          border: 1px solid rgba(45, 212, 191, 0.45);
          color: #2dd4bf;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .contact-success-box h4 {
          font-size: 1.25rem;
          color: #ffffff;
        }

        .contact-success-box p {
          color: var(--text-secondary);
          max-width: 360px;
        }

        @media (max-width: 880px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }

        @media (max-width: 480px) {
          .contact-info-card,
          .contact-form-card {
            padding: 20px;
            gap: 20px;
          }
          .contact-cta-heading {
            font-size: 1.24rem;
          }
          .contact-link-item {
            padding: 12px;
            gap: 12px;
          }
          .form-field input,
          .form-field textarea {
            font-size: 16px;
            padding: 12px 14px;
          }
        }
      `}</style>
    </section>
  );
}
