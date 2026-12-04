import { GraduationCap } from 'lucide-react';
import { skillCategories, education } from '../data/portfolioData';

export default function SkillsAndEducation() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header js-reveal">
          <span className="section-eyebrow">Technical Arsenal</span>
          <h2 className="section-title">
            Skills &amp; <span className="serif-italic">Foundations</span>
          </h2>
          <p className="section-subtitle">
            A balanced toolkit bridging modern React/Next.js frontend architecture,
            WordPress SaaS development, accessibility auditing, and technical SEO.
          </p>
        </div>

        <div className="skills-grid js-stagger-group">
          {skillCategories.map((cat) => (
            <div className="skill-card js-stagger-item" key={cat.code}>
              <div className="skill-card-head">
                <h3 className="skill-card-title">{cat.title}</h3>
                <span className="skill-card-code">/{cat.code}</span>
              </div>
              <div className="skill-chips">
                {cat.items.map((skill) => (
                  <span className="skill-chip" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="edu-banner js-reveal">
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 8 }}>
              <GraduationCap size={15} aria-hidden="true" />
              Education
            </div>
            <h3 className="edu-degree">{education.degree}</h3>
            <p className="edu-school">
              {education.institution} &bull; {education.location}
            </p>
            <div className="edu-courses">
              {education.courses.map((course) => (
                <span className="tech-tag" key={course}>
                  {course}
                </span>
              ))}
            </div>
          </div>

          <div className="exp-meta" style={{ fontSize: '0.9rem' }}>
            <div style={{ color: 'var(--accent)', fontWeight: 600 }}>{education.period}</div>
            <div>Computer Science</div>
          </div>
        </div>
      </div>
    </section>
  );
}
