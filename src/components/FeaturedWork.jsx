import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { featuredWork } from '../data/portfolioData';
import saasImg from '../assets/project-saas.jpg';
import nextjsImg from '../assets/project-nextjs.jpg';
import carecartImg from '../assets/project-carecart.jpg';
import adaImg from '../assets/project-ada.jpg';

const projectImages = {
  'saas-ui-system': saasImg,
  'ssr-react-apps': nextjsImg,
  'carecart-seo-suite': carecartImg,
  'ada-wcag-builds': adaImg
};

const categories = ['All', 'React & Next.js', 'WordPress & SaaS', 'Accessibility & SEO'];

export default function FeaturedWork() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const gridRef = useRef(null);
  const modalRef = useRef(null);

  const filteredItems =
    activeFilter === 'All'
      ? featuredWork
      : featuredWork.filter((item) => item.category === activeFilter);

  useGSAP(
    () => {
      gsap.fromTo(
        '.js-work-card',
        { opacity: 0, y: 24, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform'
        }
      );
    },
    { scope: gridRef, dependencies: [activeFilter] }
  );

  useGSAP(
    () => {
      if (!selectedProject || !modalRef.current) return;
      gsap.fromTo(
        modalRef.current,
        { opacity: 0, y: 24, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: 'power3.out' }
      );
    },
    { dependencies: [selectedProject] }
  );

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const handleCardSpotlight = (e) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="work-toolbar js-reveal">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">Selected Contributions</span>
            <h2 className="section-title">
              Impactful <span className="serif-italic">Projects</span> &amp; Systems
            </h2>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter projects by domain">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat}
                className={`filter-pill ${activeFilter === cat ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="work-grid" ref={gridRef}>
          {filteredItems.map((item) => {
            const coverImg = projectImages[item.id];
            return (
              <article
                className="work-card spotlight-card js-work-card"
                key={item.id}
                onPointerMove={handleCardSpotlight}
              >
                <div
                  className="work-card-glow"
                  style={{ background: item.accent }}
                  aria-hidden="true"
                />
                {coverImg && (
                  <div className="work-card-media">
                    <img src={coverImg} alt={`${item.title} visual preview`} loading="lazy" />
                    <div className="work-card-media-scrim" aria-hidden="true" />
                    <span
                      className="work-card-accent-pill"
                      style={{ borderColor: `${item.accent}55`, color: item.accent }}
                    >
                      {item.category}
                    </span>
                  </div>
                )}
                <div>
                  <div className="work-card-top">
                    <span className="work-category">{item.company}</span>
                    <span className="work-year">{item.year}</span>
                  </div>
                  <h3 className="work-title">{item.title}</h3>
                  <p className="work-desc" style={{ marginTop: 12 }}>
                    {item.description}
                  </p>
                </div>

                <div>
                  <ul className="work-highlights">
                    {item.highlights.map((hl, idx) => (
                      <li key={idx}>
                        <CheckCircle2
                          size={15}
                          style={{ color: item.accent, flexShrink: 0, marginTop: 3 }}
                          aria-hidden="true"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="work-card-footer">
                    <div className="tag-row">
                      {item.tags.slice(0, 4).map((tag) => (
                        <span className="tech-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="work-inspect-btn"
                      onClick={() => setSelectedProject(item)}
                    >
                      Case Study
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selectedProject && (
        <div
          className="case-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="case-modal" ref={modalRef}>
            <div className="case-modal-media">
              <img
                src={projectImages[selectedProject.id]}
                alt={`${selectedProject.title} showcase`}
              />
              <div className="work-card-media-scrim" aria-hidden="true" />
              <button
                type="button"
                className="case-modal-close"
                aria-label="Close case study"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="case-modal-body">
              <div className="work-card-top">
                <span className="work-category" style={{ color: selectedProject.accent }}>
                  {selectedProject.company} &bull; {selectedProject.role}
                </span>
                <span className="work-year">{selectedProject.year}</span>
              </div>

              <h3 id="case-modal-title" className="case-modal-title">
                {selectedProject.title}
              </h3>
              <p className="case-modal-lead">{selectedProject.tagline}</p>

              <div className="case-modal-grid">
                <div className="case-modal-box">
                  <h4>Challenge</h4>
                  <p>{selectedProject.challenge}</p>
                </div>
                <div className="case-modal-box">
                  <h4>Architecture &amp; Execution</h4>
                  <p>{selectedProject.architecture}</p>
                </div>
              </div>

              <div style={{ marginTop: 18 }}>
                <h4 className="case-modal-subhead">Key Deliverables</h4>
                <ul className="work-highlights" style={{ borderTop: 'none', paddingTop: 6 }}>
                  {selectedProject.highlights.map((hl, idx) => (
                    <li key={idx}>
                      <CheckCircle2
                        size={15}
                        style={{ color: selectedProject.accent, flexShrink: 0, marginTop: 3 }}
                        aria-hidden="true"
                      />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="tag-row" style={{ marginTop: 18 }}>
                {selectedProject.tags.map((tag) => (
                  <span className="tech-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
