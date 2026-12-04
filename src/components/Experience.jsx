import { experiences } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header js-reveal">
          <span className="section-eyebrow">Career Journey</span>
          <h2 className="section-title">
            Professional <span className="serif-italic">Experience</span>
          </h2>
          <p className="section-subtitle">
            From React &amp; Next.js SSR applications to SaaS WordPress engineering,
            accessibility compliance, and technical SEO.
          </p>
        </div>

        <div className="timeline-wrapper">
          <div className="timeline-rail" aria-hidden="true">
            <div className="timeline-rail-fill js-timeline-fill" />
          </div>

          <div className="timeline-list">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className={`exp-card js-exp-card ${exp.current ? 'is-current' : ''}`}
              >
                <span className="exp-node" aria-hidden="true" />
                <div className="exp-header">
                  <div>
                    <div className="exp-role-row">
                      <h3 className="exp-role">{exp.role}</h3>
                      {exp.current && <span className="exp-badge-current">Current</span>}
                    </div>
                    <div className="exp-company">
                      {exp.company} — {exp.focus}
                    </div>
                  </div>
                  <div className="exp-meta">
                    <div>{exp.period}</div>
                    <div>{exp.location}</div>
                  </div>
                </div>

                <p className="exp-summary">{exp.summary}</p>

                <ul className="exp-bullets">
                  {exp.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>

                <div className="tag-row">
                  {exp.stack.map((tech) => (
                    <span className="tech-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
