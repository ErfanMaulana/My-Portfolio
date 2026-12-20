import "server-only";

import Database from "better-sqlite3";
import { mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { projectSeeds } from "@/data/projects";
import type { Project } from "@/types/portfolio";

type ProjectRow = Omit<Project, "technologies"> & { technologies: string };

const globalForDatabase = globalThis as typeof globalThis & {
  portfolioDatabase?: Database.Database;
};

function openDatabase(): Database.Database {
  const databasePath =
    process.env.PORTFOLIO_DB_PATH ??
    path.join(process.cwd(), "data", "portfolio.db");

  mkdirSync(path.dirname(databasePath), { recursive: true });

  const database = new Database(databasePath);
  const schema = readFileSync(
    path.join(process.cwd(), "database", "schema.sql"),
    "utf8",
  );
  database.exec(schema);

  const projectColumns = database
    .prepare<[], { name: string }>("PRAGMA table_info(projects)")
    .all();

  if (!projectColumns.some(({ name }) => name === "category")) {
    database.exec(
      "ALTER TABLE projects ADD COLUMN category TEXT NOT NULL DEFAULT 'web'",
    );
  }

  const insertProject = database.prepare(`
    INSERT OR IGNORE INTO projects (
      slug,
      title,
      description,
      role,
      technologies,
      image_path,
      demo_url,
      repository_url,
      category,
      sort_order
    ) VALUES (
      @slug,
      @title,
      @description,
      @role,
      @technologies,
      @imagePath,
      @demoUrl,
      @repositoryUrl,
      @category,
      @sortOrder
    )
  `);

  const seedProjects = database.transaction(() => {
    for (const project of projectSeeds) {
      insertProject.run({
        ...project,
        technologies: JSON.stringify(project.technologies),
        sortOrder: project.sortOrder,
      });
    }
  });

  seedProjects();
  return database;
}

function getDatabase(): Database.Database {
  if (!globalForDatabase.portfolioDatabase) {
    globalForDatabase.portfolioDatabase = openDatabase();
  }

  return globalForDatabase.portfolioDatabase;
}

export function getProjects(): Project[] {
  const rows = getDatabase()
    .prepare<[], ProjectRow>(
      `SELECT slug, title, description, role, technologies, image_path AS imagePath,
        demo_url AS demoUrl, repository_url AS repositoryUrl, category
       FROM projects
       ORDER BY sort_order ASC`,
    )
    .all();

  return rows.map(({ technologies, ...project }) => ({
    ...project,
    technologies: JSON.parse(technologies) as string[],
  }));
}
