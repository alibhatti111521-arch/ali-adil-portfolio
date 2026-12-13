import { useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Layers,
  MapPin,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap
} from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { profile } from '../data/portfolioData';
import heroVisual from '../assets/hero-visual.jpg';

const labTabs = [
  { id: 'architecture', label: 'Architecture', icon: Layers },
  { id: 'motion', label: 'GSAP Motion', icon: Sparkles },
  { id: 'standards', label: 'A11y & SEO', icon: ShieldCheck }
];

export default function Hero({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('architecture');
  const [burstCount, setBurstCount] = useState(0);
  const cardRef = useRef(null);

  // Interactive 3D tilt + spotlight on desktop fine pointers
  const handlePointerMove = (e) => {
    const card = cardRef.current;
    if (!card || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = ((y / rect.height) - 0.5) * -7;
    const ry = ((x / rect.width) - 0.5) * 7;

    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);

    gsap.to(card, {
      rotateX: rx,
      rotateY: ry,
      transformPerspective: 900,
      duration: 0.35,
      ease: 'power2.out'
    });
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.55,
      ease: 'elastic.out(1, 0.5)'
    });
  };

  // Kinetic GSAP wave animation inside Motion tab
  useGSAP(
    () => {
      gsap.fromTo(
        '.js-lab-panel',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
      );

      if (activeTab === 'motion') {
        gsap.fromTo(
          '.js-kinetic-bar',
          { scaleY: 0.25 },
          {
            scaleY: 1,
            duration: 0.55,
            stagger: { each: 0.06, from: 'center', yoyo: true, repeat: 1 },
            ease: 'power3.inOut'
          }
        );
      }
    },
    { scope: cardRef, dependencies: [activeTab, burstCount] }
  );

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-left">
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
                href="#skills-orbit"
                className="btn btn-primary js-magnetic"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#skills-orbit');
                }}
              >
                Explore Skills Orbit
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

          <div
            ref={cardRef}
            className="hero-card spotlight-card js-hero-card"
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            aria-label="Interactive frontend engineering playground"
          >
            <div className="hero-lab-visual">
              <img
                src={heroVisual}
                alt="Abstract layered dark web architecture preview"
                className="hero-lab-img"
              />
              <div className="hero-lab-scrim" aria-hidden="true" />
              <div className="hero-lab-badge">
                <Zap size={13} aria-hidden="true" />
                Interactive Frontend Lab
              </div>
            </div>

            <div className="hero-lab-tabs" role="tablist" aria-label="Engineering focus tabs">
              {labTabs.map((tab) => {
                const TabIcon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`hero-lab-tab ${active ? 'is-active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <TabIcon size={14} aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="hero-lab-body js-lab-panel">
              {activeTab === 'architecture' && (
                <div className="lab-stack-list">
                  <div className="lab-row">
                    <span className="lab-row-key">UI Frameworks</span>
                    <span className="lab-row-val">React.js • Next.js SSR • TypeScript</span>
                  </div>
                  <div className="lab-row">
                    <span className="lab-row-key">Design Systems</span>
                    <span className="lab-row-val">Tailwind • NextUI • Chakra • MUI</span>
                  </div>
                  <div className="lab-row">
                    <span className="lab-row-key">CMS &amp; Commerce</span>
                    <span className="lab-row-val">WordPress • Elementor • ACF • PHP</span>
                  </div>
                </div>
              )}

              {activeTab === 'motion' && (
                <div className="lab-motion-box">
                  <div className="lab-bars" aria-hidden="true">
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((bar) => (
                      <span key={bar} className="lab-bar js-kinetic-bar" />
                    ))}
                  </div>
                  <div className="lab-motion-footer">
                    <span>GSAP ScrollTrigger &bull; Lenis 60fps</span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setBurstCount((c) => c + 1)}
                    >
                      Trigger Pulse
                    </button>
                  </div>
                </div>
              )}

              {activeTab === 'standards' && (
                <div className="lab-stack-list">
                  <div className="lab-row">
                    <span className="lab-row-key">Accessibility</span>
                    <span className="lab-row-val is-accent">WCAG / ADA • WAVE Audited</span>
                  </div>
                  <div className="lab-row">
                    <span className="lab-row-key">Technical SEO</span>
                    <span className="lab-row-val">Screaming Frog &bull; Semrush</span>
                  </div>
                  <div className="lab-row">
                    <span className="lab-row-key">Performance</span>
                    <span className="lab-row-val">Core Web Vitals &bull; Lazy Assets</span>
                  </div>
                </div>
              )}
            </div>

            <div className="hero-stat-grid">
              <div className="hero-stat-box">
                <div className="hero-stat-val">2.5+ Yrs</div>
                <div className="hero-stat-label">Frontend Delivery</div>
              </div>
              <div className="hero-stat-box">
                <div className="hero-stat-val">4 Companies</div>
                <div className="hero-stat-label">SaaS, Agency &amp; E-Com</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
