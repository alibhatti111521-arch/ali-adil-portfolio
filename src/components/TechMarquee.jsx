import { marqueeItems } from '../data/portfolioData';

export default function TechMarquee() {
  return (
    <section className="marquee-section" aria-label="Core technical capabilities">
      <div className="marquee-track js-marquee-track">
        {[0, 1].map((dupIndex) => (
          <div className="marquee-group" key={dupIndex} aria-hidden={dupIndex === 1}>
            {marqueeItems.map((item) => (
              <span className="marquee-item" key={`${dupIndex}-${item}`}>
                <span className="marquee-sep" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
