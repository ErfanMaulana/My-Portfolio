"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/language-provider";
import type { Project } from "@/types/portfolio";

type TechCategory = "frontend" | "backend" | "tools";
type TechFilter = "all" | TechCategory;

type TechStackProps = {
  projects: Project[];
};

export function TechStack({ projects }: TechStackProps) {
  const { messages } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<TechFilter>("all");
  const filters: { id: TechFilter; label: string }[] = [
    { id: "all", label: messages.techStack.filters.all },
    { id: "frontend", label: messages.techStack.filters.frontend },
    { id: "backend", label: messages.techStack.filters.backend },
    { id: "tools", label: messages.techStack.filters.tools },
  ];
  const visibleTechnologies = messages.techStack.items.filter(
    (technology) =>
      activeFilter === "all" || technology.category === activeFilter,
  );

  function getCategoryLabel(category: string) {
    if (category === "frontend") return messages.techStack.categories.frontend;
    if (category === "backend") return messages.techStack.categories.backend;
    return messages.techStack.categories.tools;
  }

  return (
    <section
      aria-labelledby="skills-title"
      className="skills section-wrap"
      id="skills"
    >
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">{messages.techStack.eyebrow}</p>
          <h2 className="section-title" id="skills-title">
            {messages.techStack.title}
          </h2>
        </div>
        <p className="section-aside">{messages.techStack.description}</p>
      </div>

      <div
        aria-label={messages.techStack.filterLabel}
        className="tech-filters"
        role="group"
      >
        {filters.map(({ id, label }) => (
          <button
            aria-pressed={activeFilter === id}
            className={activeFilter === id ? "is-active" : undefined}
            key={id}
            onClick={() => setActiveFilter(id)}
            type="button"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="tech-stack-grid">
        {visibleTechnologies.map((technology) => {
          const projectCount = projects.filter((project) =>
            project.technologies.some(
              (item) =>
                item.toLowerCase() === technology.name.toLowerCase(),
            ),
          ).length;

          return (
            <article className="tech-card" key={technology.name}>
              <p className="tech-card-category">
                {getCategoryLabel(technology.category)}
              </p>
              <h3>{technology.name}</h3>
              <p className="tech-card-description">
                {technology.description}
              </p>
              <span className="tech-card-meta">
                {projectCount > 0
                  ? `${projectCount} ${
                      projectCount === 1
                        ? messages.techStack.projectSingular
                        : messages.techStack.projectPlural
                    }`
                  : messages.techStack.ecosystemLabel}
              </span>
            </article>
          );
        })}
      </div>

      <div className="soft-skills">
        <span className="eyebrow">{messages.skills.workStyle}</span>
        <p>
          {messages.skills.workStyleItems.map((item, index) => (
            <span key={item}>
              {index > 0 && <i aria-hidden="true"> · </i>}
              {item}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
