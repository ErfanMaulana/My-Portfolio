"use client";

import { useLanguage } from "@/i18n/language-provider";

type PortfolioPathProps = {
  projectCount: number;
};

export function PortfolioPath({ projectCount }: PortfolioPathProps) {
  const { messages } = useLanguage();

  return (
    <section
      aria-labelledby="path-title"
      className="portfolio-path section-wrap"
    >
      <div className="section-heading-row" data-reveal>
        <div>
          <p className="eyebrow">{messages.path.eyebrow}</p>
          <h2 className="section-title" id="path-title">
            {messages.path.title}
          </h2>
        </div>
        <p className="section-aside">{messages.path.description}</p>
      </div>

      <div className="path-metrics">
        <article
          className="path-metric-card"
          data-reveal
          data-reveal-stagger
        >
          <strong>{String(projectCount).padStart(2, "0")}</strong>
          <h3>{messages.path.metrics.projectLabel}</h3>
          <p>{messages.path.metrics.projectDescription}</p>
        </article>
        <article
          className="path-metric-card"
          data-reveal
          data-reveal-stagger
        >
          <strong>{messages.path.metrics.studentValue}</strong>
          <h3>{messages.path.metrics.studentLabel}</h3>
          <p>{messages.path.metrics.studentDescription}</p>
        </article>
        <article
          className="path-metric-card path-metric-focus"
          data-reveal
          data-reveal-stagger
        >
          <strong>{messages.path.metrics.focusValue}</strong>
          <h3>{messages.path.metrics.focusLabel}</h3>
          <p>{messages.path.metrics.focusDescription}</p>
        </article>
      </div>

      <div className="path-timeline">
        <p className="eyebrow">{messages.path.timelineEyebrow}</p>
        <ol>
          {messages.path.timeline.map((item, index) => (
            <li
              className="path-timeline-item"
              data-reveal
              data-reveal-stagger
              key={item.title}
            >
              <span aria-hidden="true" className="path-timeline-index">
                0{index + 1}
              </span>
              <div>
                <p className="path-timeline-label">{item.label}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
