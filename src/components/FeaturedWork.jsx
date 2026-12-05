import { useState, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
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
  const gridRef = useRef(null);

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
              <article className="work-card js-work-card" key={item.id}>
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

                  <div className="tag-row" style={{ marginTop: 18 }}>
                    {item.tags.map((tag) => (
                      <span className="tech-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
