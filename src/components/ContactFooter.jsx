import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Linkedin, Mail, Phone } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function ContactFooter({ onNavigate }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="section" style={{ paddingBottom: 0 }}>
      <div className="container">
        <div className="contact-panel js-reveal">
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 14 }}>
              Get In Touch
            </div>
            <h2 className="section-title" style={{ marginBottom: 16 }}>
              Let&apos;s build something{' '}
              <span className="serif-italic">remarkable</span> together.
            </h2>
            <p className="section-subtitle" style={{ marginBottom: 28 }}>
              Open to Frontend Developer, React/Next.js UI Engineering, and WordPress SaaS
              opportunities. Reach out directly via email, phone, or LinkedIn.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <a href={`mailto:${profile.email}`} className="btn btn-primary js-magnetic">
                <Mail size={16} aria-hidden="true" />
                Send an Email
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn btn-secondary js-magnetic"
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {copied ? 'Email Copied' : 'Copy Email'}
              </button>
            </div>
          </div>

          <div className="contact-cards">
            <a href={`mailto:${profile.email}`} className="contact-item">
              <div className="contact-item-left">
                <div className="contact-icon-box" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className="contact-label">Email</div>
                  <div className="contact-value">{profile.email}</div>
                </div>
              </div>
              <ArrowUpRight size={17} style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
            </a>

            <a href={profile.phoneHref} className="contact-item">
              <div className="contact-item-left">
                <div className="contact-icon-box" aria-hidden="true">
                  <Phone size={18} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className="contact-label">Phone</div>
                  <div className="contact-value">{profile.phone}</div>
                </div>
              </div>
              <ArrowUpRight size={17} style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item"
            >
              <div className="contact-item-left">
                <div className="contact-icon-box" aria-hidden="true">
                  <Linkedin size={18} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className="contact-label">LinkedIn</div>
                  <div className="contact-value">linkedin.com/in/ali-adil-a7554b277</div>
                </div>
              </div>
              <ArrowUpRight size={17} style={{ color: 'var(--text-muted)' }} aria-hidden="true" />
            </a>
          </div>
        </div>

        <footer className="footer">
          <div className="footer-inner">
            <span>
              &copy; {new Date().getFullYear()} {profile.name}. Built with React, Lenis &amp; GSAP.
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate('#top')}
            >
              Back to Top
              <ArrowUp size={14} aria-hidden="true" />
            </button>
          </div>
        </footer>
      </div>

      {copied && (
        <div className="toast" role="status" aria-live="polite">
          <Check size={16} aria-hidden="true" />
          Copied {profile.email} to clipboard
        </div>
      )}
    </section>
  );
}
