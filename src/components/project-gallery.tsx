"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { ModalDialog } from "@/components/modal-dialog";
import { useLanguage } from "@/i18n/language-provider";
import type { Project, ProjectCategory } from "@/types/portfolio";

type ProjectGalleryProps = {
  projects: Project[];
};

export function ProjectGallery({ projects }: ProjectGalleryProps) {
  const { messages } = useLanguage();
  const filters: { id: "all" | ProjectCategory; label: string }[] = [
    { id: "all", label: messages.projects.filters.all },
    { id: "web", label: messages.projects.filters.web },
    { id: "ui-ux", label: messages.projects.filters.uiUx },
  ];
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategory>(
    "all",
  );
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelectedProject(null), []);
  const visibleProjects = projects.filter(
    (project) => activeFilter === "all" || project.category === activeFilter,
  );
  const selectedProjectCopy =
    selectedProject && selectedProject.slug in messages.projects.items
      ? messages.projects.items[
          selectedProject.slug as keyof typeof messages.projects.items
        ]
      : undefined;
  const selectedProjectCategory =
    selectedProject?.category === "ui-ux"
      ? messages.projects.filters.uiUx
      : messages.projects.filters.web;
  const showUiUxSlot =
    !projects.some((project) => project.category === "ui-ux") &&
    (activeFilter === "all" || activeFilter === "ui-ux");

  return (
    <>
      <section
        className="projects"
        id="projects"
        aria-labelledby="projects-title"
      >
        <div className="projects-inner">
          <div className="projects-heading" data-reveal>
            <div>
              <p className="eyebrow">{messages.projects.eyebrow}</p>
              <h2 id="projects-title">{messages.projects.title}</h2>
            </div>
            <p>{messages.projects.description}</p>
          </div>

          <div
            className="project-filters"
            data-reveal
            role="group"
            aria-label={messages.projects.filterLabel}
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

          {visibleProjects.length > 0 || showUiUxSlot ? (
            <div className="projects-grid">
              {visibleProjects.map((project, index) => {
                const projectCopy =
                  project.slug in messages.projects.items
                    ? messages.projects.items[
                        project.slug as keyof typeof messages.projects.items
                      ]
                    : undefined;

                return (
                  <article
                    className="project-card"
                    data-reveal
                    data-reveal-stagger
                    key={project.slug}
                  >
                    <button
                      aria-haspopup="dialog"
                      aria-label={`${messages.projects.openCaseStudy} ${project.title}`}
                      className="project-image-button"
                      onClick={() => setSelectedProject(project)}
                      type="button"
                    >
                      <div className="project-image">
                        <Image
                          src={project.imagePath}
                          alt={`${messages.projects.imageAlt} ${project.title}`}
                          fill
                          sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 42vw"
                          className="project-screenshot"
                        />
                        <span className="project-index">0{index + 1}</span>
                        <span
                          className="project-image-arrow"
                          aria-hidden="true"
                        >
                          ↗
                        </span>
                      </div>
                    </button>
                    <div className="project-info">
                      <div className="project-card-heading">
                        <h3>
                          <button
                            className="project-title-button"
                            onClick={() => setSelectedProject(project)}
                            type="button"
                          >
                            {project.title}
                            <span aria-hidden="true"> ↗</span>
                          </button>
                        </h3>
                        <p className="project-role">
                          {projectCopy?.role ?? project.role}
                        </p>
                      </div>
                      <p className="project-description">
                        {projectCopy?.description ?? project.description}
                      </p>
                      <div className="project-footer">
                        <div
                          className="tag-row"
                          aria-label={messages.projects.technologiesLabel}
                        >
                          {project.technologies.map((technology) => (
                            <span key={technology}>{technology}</span>
                          ))}
                        </div>
                        <div className="project-links">
                          {project.demoUrl && (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {messages.projects.live}{" "}
                              <span aria-hidden="true">↗</span>
                            </a>
                          )}
                          <a
                            href={project.repositoryUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {messages.projects.github}{" "}
                            <span aria-hidden="true">↗</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
              {showUiUxSlot && (
                <article className="project-card project-slot">
                  <div
                    className="project-slot-visual"
                    role="img"
                    aria-label={messages.projects.uiUxSlot.imageAlt}
                  >
                    <span className="slot-mark">UI/UX</span>
                    <span className="slot-orbit slot-orbit-one" />
                    <span className="slot-orbit slot-orbit-two" />
                    <span className="slot-caption">
                      {messages.projects.uiUxSlot.caption}
                    </span>
                  </div>
                  <div className="project-info">
                    <div>
                      <h3>{messages.projects.uiUxSlot.title}</h3>
                      <p className="project-role">
                        {messages.projects.uiUxSlot.role}
                      </p>
                    </div>
                    <p className="project-description">
                      {messages.projects.uiUxSlot.description}
                    </p>
                    <div className="project-footer">
                      <div
                        className="tag-row"
                        aria-label={messages.projects.uiUxSlot.categoryLabel}
                      >
                        <span>UI/UX</span>
                        <span>Figma</span>
                      </div>
                    </div>
                  </div>
                </article>
              )}
            </div>
          ) : null}
        </div>
      </section>

      {selectedProject && (
        <ModalDialog labelledBy="case-study-title" onClose={closeModal}>
          <div className="modal-topline">
            <p className="eyebrow">{messages.projects.caseStudyLabel}</p>
            <button
              aria-label={messages.projects.close}
              className="modal-close"
              onClick={closeModal}
              type="button"
            >
              ×
            </button>
          </div>
          <div className="case-study-content">
            <div className="case-study-preview">
              <Image
                alt={`${messages.projects.imageAlt} ${selectedProject.title}`}
                className="case-study-image"
                fill
                sizes="(max-width: 760px) 90vw, 52vw"
                src={selectedProject.imagePath}
              />
              <span className="case-study-preview-label">
                {messages.projects.previewLabel}
              </span>
            </div>
            <div className="case-study-copy">
              <p className="eyebrow">{selectedProjectCategory}</p>
              <h2 id="case-study-title">{selectedProject.title}</h2>
              <p className="project-role">
                {selectedProjectCopy?.role ?? selectedProject.role}
              </p>

              <div className="case-study-section">
                <h3>{messages.projects.challengeTitle}</h3>
                <p>
                  {selectedProjectCopy?.challenge ??
                    messages.projects.fallbackChallenge}
                </p>
              </div>
              <div className="case-study-section">
                <h3>{messages.projects.solutionTitle}</h3>
                <p>
                  {selectedProjectCopy?.solution ??
                    messages.projects.fallbackSolution}
                </p>
              </div>

              <div className="case-study-stack">
                <h3>{messages.projects.technologiesLabel}</h3>
                <div className="tag-row">
                  {selectedProject.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>

              <div className="case-study-links">
                {selectedProject.demoUrl && (
                  <a
                    className="button button-blue"
                    href={selectedProject.demoUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    {messages.projects.live}
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
                <a
                  className="button button-outline"
                  href={selectedProject.repositoryUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  {messages.projects.github}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </ModalDialog>
      )}
    </>
  );
}
