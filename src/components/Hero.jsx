import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, MapPin, Terminal } from 'lucide-react';
import { profile } from '../data/portfolioData';
import profilePhoto from '../assets/profile.jpg';

export default function Hero({ onNavigate }) {
  const [imgError, setImgError] = useState(false);
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="availability-pill js-hero-reveal">
              <span className="pulse-dot" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>

            <h1 className="hero-title">
              <span className="hero-line-mask">
                <span className="hero-line-inner js-hero-line">
                  Building <span className="serif-word">smooth</span>,
                </span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line-inner js-hero-line">
                  <span className="gradient-text">accessible</span> web
                </span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line-inner js-hero-line">
                  experiences.
                </span>
              </span>
            </h1>

            <p className="hero-description js-hero-reveal">
              I&apos;m <strong>{profile.name}</strong> — a {profile.role} with{' '}
              <strong>{profile.experienceYears} years</strong> of experience crafting
              pixel-perfect React, Next.js (SSR), and SaaS WordPress interfaces with
              WCAG accessibility and Core Web Vitals at the core.
            </p>

            <div className="hero-cta-row js-hero-reveal">
              <a
                href="#work"
                className="btn btn-primary js-magnetic"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#work');
                }}
              >
                Explore Selected Work
                <ArrowDownRight size={17} aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary js-magnetic"
              >
                LinkedIn Profile
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>

            <div className="hero-meta-row js-hero-reveal">
              <span className="hero-meta-item">
                <MapPin size={15} aria-hidden="true" />
                <strong>{profile.location}</strong>
              </span>
              <span className="hero-meta-item">
                <Terminal size={15} aria-hidden="true" />
                <strong>React • Next.js • TypeScript • WordPress</strong>
              </span>
            </div>
          </div>

          <div className="hero-card js-hero-card" aria-label="Developer profile card">
            <div className="hero-portrait-showcase">
              {!imgError ? (
                <img
                  src={profilePhoto}
                  alt={`${profile.name} — ${profile.role}`}
                  className="hero-portrait-img"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="avatar-fallback-lg" aria-hidden="true">
                  AA
                </div>
              )}
              <div className="hero-portrait-scrim" aria-hidden="true" />
              <div className="hero-portrait-overlay">
                <div>
                  <div className="hero-profile-name">{profile.name}</div>
                  <div className="hero-profile-role">
                    {profile.role} &bull; 2.5+ Years
                  </div>
                </div>
                <span className="hero-portrait-chip">
                  <span className="pulse-dot" aria-hidden="true" />
                  Open to Work
                </span>
              </div>
            </div>

            <div className="hero-card-top">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="code-filename">ali-adil.config.ts</span>
            </div>

            <pre className="code-block">
              <code>
                <span className="code-punc">const</span>{' '}
                <span className="code-key">developer</span>{' '}
                <span className="code-punc">=</span> {'{\n'}
                {'  '}name<span className="code-punc">:</span>{' '}
                <span className="code-str">&quot;Ali Adil&quot;</span>
                <span className="code-punc">,</span>
                {'\n'}
                {'  '}role<span className="code-punc">:</span>{' '}
                <span className="code-str">&quot;Frontend Developer&quot;</span>
                <span className="code-punc">,</span>
                {'\n'}
                {'  '}core<span className="code-punc">:</span> [
                <span className="code-str">&quot;React.js&quot;</span>,{' '}
                <span className="code-str">&quot;Next.js&quot;</span>,{' '}
                <span className="code-str">&quot;TS&quot;</span>]
                <span className="code-punc">,</span>
                {'\n'}
                {'  '}cms<span className="code-punc">:</span>{' '}
                <span className="code-str">&quot;WordPress / Elementor / ACF&quot;</span>
                <span className="code-punc">,</span>
                {'\n'}
                {'  '}standards<span className="code-punc">:</span> [
                <span className="code-str">&quot;WCAG/ADA&quot;</span>,{' '}
                <span className="code-str">&quot;Technical SEO&quot;</span>]
                <span className="code-punc">,</span>
                {'\n'}
                {'  '}pixelPerfect<span className="code-punc">:</span>{' '}
                <span className="code-bool">true</span>
                {'\n}'}
              </code>
            </pre>

            <div className="hero-stat-grid">
              <div className="hero-stat-box">
                <div className="hero-stat-val">2.5+ Yrs</div>
                <div className="hero-stat-label">Frontend Experience</div>
              </div>
              <div className="hero-stat-box">
                <div className="hero-stat-val">4 Roles</div>
                <div className="hero-stat-label">SaaS &amp; Agency Delivery</div>
              </div>
              <div className="hero-stat-box">
                <div className="hero-stat-val">WCAG / ADA</div>
                <div className="hero-stat-label">Inclusive Interfaces</div>
              </div>
              <div className="hero-stat-box">
                <div className="hero-stat-val">BSCS</div>
                <div className="hero-stat-label">UMT Lahore (2023)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
