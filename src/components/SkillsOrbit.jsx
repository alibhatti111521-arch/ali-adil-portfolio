import { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { orbitalSkills, profile } from '../data/portfolioData';
import profilePhoto from '../assets/profile.jpg';

const orbitFilters = ['All Orbit', 'Frontend UI', 'CMS & Backend', 'A11y & SEO'];

export default function SkillsOrbit() {
  const [selectedId, setSelectedId] = useState(orbitalSkills[0].id);
  const [activeFilter, setActiveFilter] = useState('All Orbit');
  const [isPaused, setIsPaused] = useState(false);
  const sectionRef = useRef(null);
  const innerRingRef = useRef(null);
  const outerRingRef = useRef(null);
  const innerTweenRef = useRef(null);
  const outerTweenRef = useRef(null);

  const visibleSkills = useMemo(() => {
    if (activeFilter === 'All Orbit') return orbitalSkills;
    return orbitalSkills.filter((s) => s.category === activeFilter);
  }, [activeFilter]);

  const activeSkill =
    orbitalSkills.find((s) => s.id === selectedId) || visibleSkills[0] || orbitalSkills[0];

  // Continuous counter-rotating orbital rings on desktop (paused cleanly on hover/focus)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        innerTweenRef.current = gsap.to(innerRingRef.current, {
          rotation: 360,
          duration: 54,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%'
        });

        outerTweenRef.current = gsap.to(outerRingRef.current, {
          rotation: -360,
          duration: 78,
          repeat: -1,
          ease: 'none',
          transformOrigin: '50% 50%'
        });

        // Counter-rotate inner labels so pills remain upright
        gsap.to('.js-orbit-counter-inner', {
          rotation: -360,
          duration: 54,
          repeat: -1,
          ease: 'none'
        });

        gsap.to('.js-orbit-counter-outer', {
          rotation: 360,
          duration: 78,
          repeat: -1,
          ease: 'none'
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const handlePauseToggle = (pause) => {
    setIsPaused(pause);
    const scale = pause ? 0 : 1;
    gsap.to(
      [
        innerTweenRef.current,
        outerTweenRef.current,
        ...gsap.getTweensOf('.js-orbit-counter-inner'),
        ...gsap.getTweensOf('.js-orbit-counter-outer')
      ].filter(Boolean),
      { timeScale: scale, duration: 0.35 }
    );
  };

  // Animate inspector card when selected skill changes
  useGSAP(
    () => {
      gsap.fromTo(
        '.js-orbit-inspector',
        { opacity: 0.5, y: 8 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
      );
    },
    { scope: sectionRef, dependencies: [activeSkill.id] }
  );

  const cycleSkill = (dir) => {
    const pool = visibleSkills.length > 0 ? visibleSkills : orbitalSkills;
    const idx = pool.findIndex((s) => s.id === activeSkill.id);
    const nextIdx = (idx + dir + pool.length) % pool.length;
    setSelectedId(pool[nextIdx].id);
  };

  const getNodePosition = (ring, angleDeg) => {
    const rad = (angleDeg * Math.PI) / 180;
    const radiusPct = ring === 'inner' ? 32.5 : 46.5;
    const x = 50 + radiusPct * Math.cos(rad);
    const y = 50 + radiusPct * Math.sin(rad);
    return { left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%` };
  };

  return (
    <section id="skills-orbit" className="section orbit-section" ref={sectionRef}>
      <div className="container">
        <div className="work-toolbar js-reveal" style={{ marginBottom: 36 }}>
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">Core Ecosystem</span>
            <h2 className="section-title">
              Skills in <span className="serif-italic">Orbit</span>
            </h2>
            <p className="section-subtitle">
              Hover or select any skill node around my studio portrait to inspect how I apply it
              in production.
            </p>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter skills orbit">
            {orbitFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter}
                className={`filter-pill ${activeFilter === filter ? 'is-active' : ''}`}
                onClick={() => {
                  setActiveFilter(filter);
                  const firstMatch =
                    filter === 'All Orbit'
                      ? orbitalSkills[0]
                      : orbitalSkills.find((s) => s.category === filter);
                  if (firstMatch) setSelectedId(firstMatch.id);
                }}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="orbit-layout">
          {/* Desktop & Tablet Interactive Orbital Constellation */}
          <div
            className="orbit-stage js-reveal"
            onMouseEnter={() => handlePauseToggle(true)}
            onMouseLeave={() => handlePauseToggle(false)}
          >
            {/* Concentric SVG Guide Rings */}
            <svg className="orbit-svg" viewBox="0 0 600 600" aria-hidden="true">
              <defs>
                <radialGradient id="orbitCenterGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(52, 211, 153, 0.24)" />
                  <stop offset="65%" stopColor="rgba(56, 189, 248, 0.06)" />
                  <stop offset="100%" stopColor="transparent" />
                </radialGradient>
              </defs>
              <circle cx="300" cy="300" r="285" fill="url(#orbitCenterGlow)" />
              <circle
                cx="300"
                cy="300"
                r="195"
                fill="none"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="1"
                strokeDasharray="5 7"
              />
              <circle
                cx="300"
                cy="300"
                r="279"
                fill="none"
                stroke="rgba(52, 211, 153, 0.16)"
                strokeWidth="1"
                strokeDasharray="3 8"
              />
            </svg>

            {/* Center Studio Portrait Core */}
            <div className="orbit-center-core">
              <div className="orbit-center-ring" aria-hidden="true" />
              <div className="orbit-portrait-frame">
                <img
                  src={profilePhoto}
                  alt={`${profile.name} studio portrait`}
                  className="orbit-portrait-img"
                />
                <div className="orbit-portrait-vignette" aria-hidden="true" />
              </div>
              <div className="orbit-center-badge">
                <span className="pulse-dot" aria-hidden="true" />
                <span>{profile.name}</span>
              </div>
            </div>

            {/* Inner Ring Nodes */}
            <div ref={innerRingRef} className="orbit-ring-layer">
              {orbitalSkills
                .filter((s) => s.ring === 'inner')
                .map((skill) => {
                  const pos = getNodePosition(skill.ring, skill.angle);
                  const isActive = activeSkill.id === skill.id;
                  const isDimmed =
                    activeFilter !== 'All Orbit' && skill.category !== activeFilter;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      style={{
                        ...pos,
                        '--node-accent': skill.accent
                      }}
                      className={`orbit-node js-orbit-counter-inner ${
                        isActive ? 'is-active' : ''
                      } ${isDimmed ? 'is-dimmed' : ''}`}
                      onMouseEnter={() => setSelectedId(skill.id)}
                      onFocus={() => {
                        handlePauseToggle(true);
                        setSelectedId(skill.id);
                      }}
                      onBlur={() => handlePauseToggle(false)}
                      onClick={() => setSelectedId(skill.id)}
                      aria-pressed={isActive}
                    >
                      <span className="orbit-node-dot" aria-hidden="true" />
                      <span>{skill.name}</span>
                    </button>
                  );
                })}
            </div>

            {/* Outer Ring Nodes */}
            <div ref={outerRingRef} className="orbit-ring-layer">
              {orbitalSkills
                .filter((s) => s.ring === 'outer')
                .map((skill) => {
                  const pos = getNodePosition(skill.ring, skill.angle);
                  const isActive = activeSkill.id === skill.id;
                  const isDimmed =
                    activeFilter !== 'All Orbit' && skill.category !== activeFilter;
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      style={{
                        ...pos,
                        '--node-accent': skill.accent
                      }}
                      className={`orbit-node js-orbit-counter-outer ${
                        isActive ? 'is-active' : ''
                      } ${isDimmed ? 'is-dimmed' : ''}`}
                      onMouseEnter={() => setSelectedId(skill.id)}
                      onFocus={() => {
                        handlePauseToggle(true);
                        setSelectedId(skill.id);
                      }}
                      onBlur={() => handlePauseToggle(false)}
                      onClick={() => setSelectedId(skill.id)}
                      aria-pressed={isActive}
                    >
                      <span className="orbit-node-dot" aria-hidden="true" />
                      <span>{skill.name}</span>
                    </button>
                  );
                })}
            </div>

            <div className="orbit-pause-indicator" aria-hidden="true">
              {isPaused ? 'Orbit Paused • Inspecting' : 'Live Orbit • Hover Any Skill'}
            </div>
          </div>

          {/* Mobile Compact Studio Portrait + Interactive Skill Pills */}
          <div className="orbit-mobile-panel">
            <div className="orbit-mobile-hero">
              <div className="orbit-center-core is-compact">
                <div className="orbit-center-ring" aria-hidden="true" />
                <div className="orbit-portrait-frame">
                  <img
                    src={profilePhoto}
                    alt={`${profile.name} studio portrait`}
                    className="orbit-portrait-img"
                  />
                  <div className="orbit-portrait-vignette" aria-hidden="true" />
                </div>
                <div className="orbit-center-badge">
                  <span className="pulse-dot" aria-hidden="true" />
                  <span>{profile.name}</span>
                </div>
              </div>
            </div>

            <div className="orbit-mobile-chips">
              {visibleSkills.map((skill) => {
                const isActive = activeSkill.id === skill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    style={{ '--node-accent': skill.accent }}
                    className={`orbit-mobile-chip ${isActive ? 'is-active' : ''}`}
                    onClick={() => setSelectedId(skill.id)}
                    aria-pressed={isActive}
                  >
                    <span className="orbit-node-dot" aria-hidden="true" />
                    {skill.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Skill Inspector Panel */}
          <aside className="orbit-inspector glass-card js-orbit-inspector" aria-live="polite">
            <div className="orbit-inspector-head">
              <span
                className="orbit-inspector-cat"
                style={{ color: activeSkill.accent, borderColor: `${activeSkill.accent}44` }}
              >
                <Sparkles size={13} aria-hidden="true" />
                {activeSkill.category}
              </span>

              <div className="orbit-cycle-btns">
                <button
                  type="button"
                  className="orbit-cycle-btn"
                  aria-label="Previous skill"
                  onClick={() => cycleSkill(-1)}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="orbit-cycle-btn"
                  aria-label="Next skill"
                  onClick={() => cycleSkill(1)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <h3 className="orbit-inspector-title">{activeSkill.name}</h3>
            <div className="orbit-inspector-used">Applied at: {activeSkill.usedAt}</div>
            <p className="orbit-inspector-desc">{activeSkill.detail}</p>

            <div className="orbit-quick-index">
              <span className="orbit-index-label">Quick Jump</span>
              <div className="orbit-index-dots">
                {visibleSkills.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Select ${s.name}`}
                    className={`orbit-index-pill ${s.id === activeSkill.id ? 'is-active' : ''}`}
                    style={
                      s.id === activeSkill.id
                        ? { background: activeSkill.accent, borderColor: activeSkill.accent }
                        : undefined
                    }
                    onClick={() => setSelectedId(s.id)}
                  />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
