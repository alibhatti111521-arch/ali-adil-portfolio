import { Code2, Gauge, Layers, ShieldCheck } from 'lucide-react';
import { profile } from '../data/portfolioData';
import showcaseUi from '../assets/showcase-ui.jpg';

const icons = [Code2, ShieldCheck, Gauge, Layers];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header js-reveal">
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">
            Engineering interfaces that feel{' '}
            <span className="serif-italic">effortless</span> and built to scale.
          </h2>
        </div>

        <div className="about-grid">
          <div className="glass-card about-copy js-reveal">
            {profile.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="highlights-grid js-stagger-group">
            {profile.highlights.map((item, index) => {
              const Icon = icons[index % icons.length];
              return (
                <article className="highlight-card js-stagger-item" key={item.label}>
                  <div className="highlight-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="highlight-label">{item.label}</div>
                    <div className="highlight-value">{item.value}</div>
                    <p className="highlight-detail">{item.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="about-visual-strip js-reveal">
          <img
            src={showcaseUi}
            alt="Responsive dark-mode dashboard and mobile UI showcase"
          />
          <div className="about-visual-caption">
            <div>
              <div className="section-eyebrow" style={{ marginBottom: 4 }}>
                Design-to-Production
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.15rem' }}>
                Figma &amp; Adobe XD to Responsive React, Next.js &amp; WordPress Interfaces
              </div>
            </div>
            <span className="tech-tag">Desktop &bull; Tablet &bull; Mobile</span>
          </div>
        </div>
      </div>
    </section>
  );
}
