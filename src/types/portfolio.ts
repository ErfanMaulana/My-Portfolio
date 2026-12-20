export type ProjectCategory = "web" | "ui-ux";

export type Project = {
  slug: string;
  title: string;
  description: string;
  role: string;
  technologies: string[];
  imagePath: string;
  demoUrl: string | null;
  repositoryUrl: string;
  category: ProjectCategory;
};
