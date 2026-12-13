import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import SkillsOrbit from './components/SkillsOrbit';
import MotionReel from './components/MotionReel';
import About from './components/About';
import Experience from './components/Experience';
import FeaturedWork from './components/FeaturedWork';
import SkillsAndEducation from './components/SkillsAndEducation';
import ContactFooter from './components/ContactFooter';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const containerRef = useRef(null);
  const lenisRef = useRef(null);
  const cursorGlowRef = useRef(null);

  // Smooth scrolling via Lenis synced to GSAP ticker
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Subtle ambient cursor glow on fine-pointer devices
  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion || !cursorGlowRef.current) return undefined;

    const xTo = gsap.quickTo(cursorGlowRef.current, 'left', { duration: 0.45, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursorGlowRef.current, 'top', { duration: 0.45, ease: 'power3.out' });

    const onPointerMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  // Master GSAP animations
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Navbar & Hero entrance timeline
        const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        heroTl
          .from('.js-nav-entrance', {
            y: -28,
            opacity: 0,
            duration: 0.8
          })
          .from(
            '.js-hero-line',
            {
              yPercent: 115,
              duration: 0.95,
              stagger: 0.1
            },
            '-=0.45'
          )
          .from(
            '.js-hero-reveal',
            {
              y: 22,
              opacity: 0,
              duration: 0.75,
              stagger: 0.08
            },
            '-=0.55'
          )
          .from(
            '.js-hero-card',
            {
              y: 36,
              opacity: 0,
              scale: 0.96,
              duration: 0.9
            },
            '-=0.65'
          );

        // Gentle floating motion on Hero code card
        gsap.to('.js-hero-card', {
          y: -8,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });

        // Top scroll progress bar
        gsap.to('.js-scroll-progress', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25
          }
        });

        // Infinite horizontal marquee
        gsap.to('.js-marquee-track', {
          xPercent: -50,
          duration: 28,
          repeat: -1,
          ease: 'none'
        });

        // Scroll-triggered section reveals
        gsap.utils.toArray('.js-reveal').forEach((el) => {
          gsap.from(el, {
            y: 34,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true
            }
          });
        });

        // Staggered card groups (Highlights & Skills)
        gsap.utils.toArray('.js-stagger-group').forEach((group) => {
          const items = group.querySelectorAll('.js-stagger-item');
          gsap.from(items, {
            y: 28,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: group,
              start: 'top 84%',
              once: true
            }
          });
        });

        // Timeline vertical rail scrub fill
        gsap.to('.js-timeline-fill', {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-wrapper',
            start: 'top 70%',
            end: 'bottom 75%',
            scrub: 0.4
          }
        });

        // Experience cards entrance
        gsap.utils.toArray('.js-exp-card').forEach((card) => {
          gsap.from(card, {
            x: -24,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: card,
              start: 'top 86%',
              once: true
            }
          });
        });

        // Magnetic micro-interaction on primary CTAs
        const magneticCleanups = [];
        gsap.utils.toArray('.js-magnetic').forEach((btn) => {
          const onMove = (e) => {
            const rect = btn.getBoundingClientRect();
            const relX = e.clientX - rect.left - rect.width / 2;
            const relY = e.clientY - rect.top - rect.height / 2;
            gsap.to(btn, {
              x: relX * 0.18,
              y: relY * 0.18,
              duration: 0.3,
              ease: 'power2.out'
            });
          };
          const onLeave = () => {
            gsap.to(btn, {
              x: 0,
              y: 0,
              duration: 0.45,
              ease: 'elastic.out(1, 0.5)'
            });
          };
          btn.addEventListener('mousemove', onMove);
          btn.addEventListener('mouseleave', onLeave);
          magneticCleanups.push(() => {
            btn.removeEventListener('mousemove', onMove);
            btn.removeEventListener('mouseleave', onLeave);
          });
        });

        return () => {
          magneticCleanups.forEach((fn) => fn());
        };
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const handleNavigate = (targetSelector) => {
    if (targetSelector === '#top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.querySelector(targetSelector);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -84, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar js-scroll-progress" />
      </div>

      <div className="ambient-canvas" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-orb ambient-orb--emerald" />
        <div className="ambient-orb ambient-orb--cyan" />
      </div>

      <div ref={cursorGlowRef} className="cursor-glow" aria-hidden="true" />

      <div className="page-shell">
        <Navbar onNavigate={handleNavigate} />

        <main id="main-content">
          <Hero onNavigate={handleNavigate} />
          <TechMarquee />
          <SkillsOrbit />
          <MotionReel />
          <About />
          <Experience />
          <FeaturedWork />
          <SkillsAndEducation />
          <ContactFooter onNavigate={handleNavigate} />
        </main>
      </div>
    </div>
  );
}
