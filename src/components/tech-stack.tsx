"use client";

import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "@/i18n/language-provider";
import type { Messages } from "@/i18n/messages";
import type { Project } from "@/types/portfolio";
import {
  siCss,
  siFigma,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siLaravel,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  type SimpleIcon,
} from "simple-icons/icons";

type TechCategory = "frontend" | "backend" | "tools";
type TechFilter = "all" | TechCategory;

type TechStackProps = {
  projects: Project[];
};

type TechnologyName = Messages["techStack"]["items"][number]["name"];
type TechnologyLogo = SimpleIcon | { kind: "api" } | { src: string };

const technologyLogos: Record<TechnologyName, readonly TechnologyLogo[]> = {
  React: [siReact],
  "Next.js": [siNextdotjs],
  TypeScript: [siTypescript],
  "Tailwind CSS": [siTailwindcss],
  HTML: [siHtml5],
  CSS: [siCss],
  JavaScript: [siJavascript],
  PHP: [siPhp],
  Laravel: [siLaravel],
  Python: [siPython],
  "Node.js": [siNodedotjs],
  Supabase: [siSupabase],
  MySQL: [siMysql],
  "REST API": [{ kind: "api" }],
  Figma: [siFigma],
  Canva: [{ src: "/tech-icons/canva.svg" }],
  "Git & GitHub": [siGit, siGithub],
  "VS Code": [{ src: "/tech-icons/vscode.svg" }],
};

function TechnologyBrandIcon({ logo }: { logo: TechnologyLogo }) {
  if ("src" in logo) {
    return (
      <Image
        alt=""
        className="tech-card-logo-image"
        height={28}
        src={logo.src}
        width={28}
      />
    );
  }

  if ("kind" in logo) {
    return (
      <svg
        aria-hidden="true"
        className="tech-card-logo-mark tech-card-api-mark"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle cx="5" cy="12" r="2" />
        <circle cx="19" cy="7" r="2" />
        <circle cx="19" cy="17" r="2" />
        <path d="m7 11 10-3M7 13l10 3" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="tech-card-logo-mark"
      viewBox="0 0 24 24"
    >
      <path d={logo.path} fill={`#${logo.hex}`} />
    </svg>
  );
}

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
      <div className="section-heading-row" data-reveal>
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
            <article
              className="tech-card"
              data-reveal
              data-reveal-stagger
              key={technology.name}
            >
              <div className="tech-card-topline">
                <p className="tech-card-category">
                  {getCategoryLabel(technology.category)}
                </p>
                <span aria-hidden="true" className="tech-card-logo">
                  {technologyLogos[technology.name].map((logo, index) => (
                    <TechnologyBrandIcon
                      key={`${technology.name}-${index}`}
                      logo={logo}
                    />
                  ))}
                </span>
              </div>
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
