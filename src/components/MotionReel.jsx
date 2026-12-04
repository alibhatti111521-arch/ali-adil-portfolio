import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Sparkles, CheckCircle2, Layers, ShieldCheck, Gauge, Code2 } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import heroVisual from '../assets/hero-visual.jpg';
import showcaseUi from '../assets/showcase-ui.jpg';

const scenes = [
  {
    id: 'react-ssr',
    code: '01 / REACT & NEXT.JS',
    title: 'Server-Rendered UI Speed',
    subtitle: 'Modular components, clean state logic, and smooth GSAP choreography.',
    accent: '#34d399',
    icon: Code2,
    metrics: ['Next.js SSR', 'TypeScript', 'Tailwind & Chakra UI'],
    visualType: 'code-ui'
  },
  {
    id: 'saas-wp',
    code: '02 / SAAS WORDPRESS',
    title: 'Figma to Pixel-Perfect Themes',
    subtitle: 'Custom child themes, dynamic ACF blocks, and conversion-ready SaaS pages.',
    accent: '#38bdf8',
    icon: Layers,
    metrics: ['Child Themes', 'Swiper.js', 'CPTs & ACF'],
    visualType: 'layout-grid'
  },
  {
    id: 'wcag-ada',
    code: '03 / ACCESSIBILITY',
    title: 'Inclusive WCAG & ADA Builds',
    subtitle: 'Keyboard-navigable landmarks, ARIA semantics, and WAVE-verified contrast.',
    accent: '#a78bfa',
    icon: ShieldCheck,
    metrics: ['WCAG 2.1 AA', 'WAVE Audited', 'Semantic HTML5'],
    visualType: 'a11y-scan'
  },
  {
    id: 'seo-vitals',
    code: '04 / CORE WEB VITALS',
    title: 'Technical SEO & Performance',
    subtitle: 'Screaming Frog & Semrush crawl health paired with lazy-loaded asset pipelines.',
    accent: '#f59e0b',
    icon: Gauge,
    metrics: ['Screaming Frog', 'Semrush', 'Caching & Lazy Load'],
    visualType: 'vitals-ring'
  }
];

export default function MotionReel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const reelRef = useRef(null);
  const progressRef = useRef(null);
  const canvasRef = useRef(null);

  const currentScene = scenes[activeIndex];

  // Auto-advance reel every 4.5s when playing
  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % scenes.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  // Ambient flowing mesh particles inside the video stage
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId;
    let t = 0;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = Math.max(320, Math.floor(rect.width));
      canvas.height = Math.max(240, Math.floor(rect.height));
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      // Subtle glowing wave ribbons
      for (let line = 0; line < 3; line++) {
        ctx.beginPath();
        const alpha = 0.08 + line * 0.04;
        ctx.strokeStyle =
          line === 0
            ? `rgba(52, 211, 153, ${alpha})`
            : line === 1
              ? `rgba(56, 189, 248, ${alpha})`
              : `rgba(167, 139, 250, ${alpha})`;
        ctx.lineWidth = 1.5;

        for (let x = 0; x <= width; x += 14) {
          const y =
            height * (0.45 + line * 0.1) +
            Math.sin(x * 0.008 + t + line * 1.3) * 28 +
            Math.cos(x * 0.004 - t * 0.7) * 16;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        t += 0.018;
        frameId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // GSAP scene transition & progress bar animation
  useGSAP(
    () => {
      gsap.fromTo(
        '.js-reel-bg',
        { scale: 1.09, opacity: 0.1 },
        { scale: 1, opacity: 0.22, duration: 4.3, ease: 'power1.out' }
      );

      gsap.fromTo(
        '.js-reel-stage-content',
        { opacity: 0, y: 18, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.js-reel-block',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.08, delay: 0.1, ease: 'power2.out' }
      );

      if (progressRef.current) {
        gsap.killTweensOf(progressRef.current);
        if (isPlaying) {
          gsap.fromTo(
            progressRef.current,
            { scaleX: 0 },
            { scaleX: 1, duration: 4.5, ease: 'none' }
          );
        } else {
          gsap.set(progressRef.current, { scaleX: 1 });
        }
      }
    },
    { scope: reelRef, dependencies: [activeIndex, isPlaying] }
  );

  const Icon = currentScene.icon;

  return (
    <section className="section" style={{ paddingTop: 72, paddingBottom: 40 }}>
      <div className="container">
        <div className="reel-shell js-reveal" ref={reelRef}>
          <div className="reel-topbar">
            <div className="reel-badge">
              <Sparkles size={14} aria-hidden="true" />
              <span>Interactive Motion Showreel</span>
            </div>

            <div className="reel-controls">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause showreel' : 'Play showreel'}
              >
                {isPlaying ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
                {isPlaying ? 'Pause Reel' : 'Play Reel'}
              </button>
            </div>
          </div>

          <div className="reel-stage">
            <img
              src={activeIndex % 2 === 0 ? heroVisual : showcaseUi}
              alt=""
              className="reel-bg-media js-reel-bg"
              aria-hidden="true"
            />
            <div className="reel-bg-scrim" aria-hidden="true" />
            <canvas ref={canvasRef} className="reel-canvas" aria-hidden="true" />

            <div className="reel-stage-grid js-reel-stage-content">
              <div className="reel-copy">
                <div className="reel-scene-code" style={{ color: currentScene.accent }}>
                  <Icon size={16} aria-hidden="true" />
                  <span>{currentScene.code}</span>
                </div>
                <h3 className="reel-scene-title">{currentScene.title}</h3>
                <p className="reel-scene-sub">{currentScene.subtitle}</p>

                <div className="tag-row" style={{ marginTop: 20 }}>
                  {currentScene.metrics.map((metric) => (
                    <span className="tech-tag js-reel-block" key={metric}>
                      <CheckCircle2
                        size={12}
                        style={{ color: currentScene.accent, marginRight: 6, verticalAlign: '-1px' }}
                        aria-hidden="true"
                      />
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              <div className="reel-mockup" style={{ '--scene-accent': currentScene.accent }}>
                <div className="reel-mockup-bar">
                  <span />
                  <span />
                  <span />
                </div>

                {currentScene.visualType === 'code-ui' && (
                  <div className="reel-viz-grid">
                    <div className="reel-viz-card is-wide js-reel-block">
                      <span className="reel-viz-pill">SSR Hydrated</span>
                      <div className="reel-viz-line w-80" />
                      <div className="reel-viz-line w-55" />
                    </div>
                    <div className="reel-viz-card js-reel-block">
                      <div className="reel-viz-dot" />
                      <div className="reel-viz-line w-70" />
                    </div>
                    <div className="reel-viz-card js-reel-block">
                      <div className="reel-viz-dot" />
                      <div className="reel-viz-line w-60" />
                    </div>
                  </div>
                )}

                {currentScene.visualType === 'layout-grid' && (
                  <div className="reel-viz-grid">
                    <div className="reel-viz-card js-reel-block">
                      <span className="reel-viz-pill">Starter</span>
                      <div className="reel-viz-line w-60" />
                    </div>
                    <div className="reel-viz-card is-featured js-reel-block">
                      <span className="reel-viz-pill">Pro SaaS</span>
                      <div className="reel-viz-line w-80" />
                    </div>
                    <div className="reel-viz-card is-wide js-reel-block">
                      <div className="reel-viz-line w-70" />
                      <div className="reel-viz-line w-55" />
                    </div>
                  </div>
                )}

                {currentScene.visualType === 'a11y-scan' && (
                  <div className="reel-viz-grid">
                    <div className="reel-viz-card is-wide js-reel-block">
                      <span className="reel-viz-pill">WAVE • 0 Errors</span>
                      <div className="reel-viz-line w-80" />
                    </div>
                    <div className="reel-viz-card js-reel-block">
                      <span className="reel-viz-pill">Focus Ring</span>
                      <div className="reel-viz-line w-70" />
                    </div>
                    <div className="reel-viz-card js-reel-block">
                      <span className="reel-viz-pill">ARIA Roles</span>
                      <div className="reel-viz-line w-60" />
                    </div>
                  </div>
                )}

                {currentScene.visualType === 'vitals-ring' && (
                  <div className="reel-viz-grid">
                    <div className="reel-viz-card js-reel-block">
                      <span className="reel-viz-score">LCP</span>
                      <div className="reel-viz-line w-70" />
                    </div>
                    <div className="reel-viz-card js-reel-block">
                      <span className="reel-viz-score">CLS</span>
                      <div className="reel-viz-line w-60" />
                    </div>
                    <div className="reel-viz-card is-wide js-reel-block">
                      <span className="reel-viz-pill">Screaming Frog • Clean Crawl</span>
                      <div className="reel-viz-line w-80" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="reel-progress-track" aria-hidden="true">
              <div
                ref={progressRef}
                className="reel-progress-fill"
                style={{ background: currentScene.accent }}
              />
            </div>
          </div>

          <div className="reel-tabs" role="tablist" aria-label="Showreel scenes">
            {scenes.map((scene, index) => (
              <button
                key={scene.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                className={`reel-tab ${index === activeIndex ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(index)}
              >
                <span className="reel-tab-num">0{index + 1}</span>
                <span className="reel-tab-label">{scene.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
