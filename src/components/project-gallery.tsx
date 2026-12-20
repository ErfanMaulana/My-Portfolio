"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project, ProjectCategory } from "@/types/portfolio";

type ProjectGalleryProps = {
  projects: Project[];
};

const filters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "ui-ux", label: "UI/UX" },
];

export function ProjectGallery({ projects }: ProjectGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]["id"]>(
    "all",
  );
  const visibleProjects = projects.filter(
    (project) => activeFilter === "all" || project.category === activeFilter,
  );
  const showUiUxSlot =
    !projects.some((project) => project.category === "ui-ux") &&
    (activeFilter === "all" || activeFilter === "ui-ux");

  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <div className="projects-inner">
        <div className="projects-heading">
          <div>
            <p className="eyebrow">KARYA PILIHAN</p>
            <h2 id="projects-title">Proyek yang saya bangun.</h2>
          </div>
          <p>
            Beberapa karya yang memberi ruang untuk belajar, bekerja sama,
            dan membuat proses sehari-hari menjadi lebih mudah.
          </p>
        </div>

        <div className="project-filters" role="group" aria-label="Filter proyek">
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
            {visibleProjects.map((project, index) => (
              <article className="project-card" key={project.slug}>
                <a
                  className="project-image-link"
                  href={project.demoUrl ?? project.repositoryUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Lihat ${project.title}`}
                >
                  <div className="project-image">
                    <Image
                      src={project.imagePath}
                      alt={`Dokumentasi proyek ${project.title}`}
                      fill
                      sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 42vw"
                      className="project-screenshot"
                    />
                    <span className="project-index">0{index + 1}</span>
                    <span className="project-image-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </a>
                <div className="project-info">
                  <div>
                    <h3>{project.title}</h3>
                    <p className="project-role">{project.role}</p>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="project-footer">
                    <div className="tag-row" aria-label="Teknologi">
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
                          Live <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
            {showUiUxSlot && (
              <article className="project-card project-slot">
                <div
                  className="project-slot-visual"
                  role="img"
                  aria-label="Slot untuk proyek UI/UX berikutnya"
                >
                  <span className="slot-mark">UI/UX</span>
                  <span className="slot-orbit slot-orbit-one" />
                  <span className="slot-orbit slot-orbit-two" />
                  <span className="slot-caption">CASE STUDY · COMING NEXT</span>
                </div>
                <div className="project-info">
                  <div>
                    <h3>Studi kasus berikutnya</h3>
                    <p className="project-role">Slot proyek UI/UX</p>
                  </div>
                  <p className="project-description">
                    Ruang untuk menampilkan proses dan hasil desain setelah
                    detail proyek serta dokumentasinya siap dibagikan.
                  </p>
                  <div className="project-footer">
                    <div className="tag-row" aria-label="Kategori proyek">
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
  );
}
