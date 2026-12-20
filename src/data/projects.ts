import type { Project } from "@/types/portfolio";

export type ProjectSeed = Project & {
  sortOrder: number;
};

export const projectSeeds: ProjectSeed[] = [
  {
    slug: "lsp-smkn-1-ciamis",
    title: "LSP SMKN 1 Ciamis",
    description:
      "Sistem berbasis web untuk mengelola proses sertifikasi kompetensi, data asesi dan asesor, skema, serta informasi penilaian secara terpusat.",
    role: "Project Manager & Frontend Developer",
    technologies: ["Laravel", "HTML", "CSS"],
    imagePath: "/dokumentasi%20lsp.png",
    demoUrl: "https://lsp.smkn1ciamis.id/",
    repositoryUrl: "https://github.com/ErfanMaulana/LSP_SMKN1Ciamis",
    category: "web",
    sortOrder: 1,
  },
  {
    slug: "cafe-engineering",
    title: "Cafe Engineering",
    description:
      "Website POS dan pemesanan online untuk membantu pelanggan memesan makanan dan minuman serta mengurangi antrean di Cafe Engineering.",
    role: "Full Stack Developer",
    technologies: ["Laravel", "MySQL"],
    imagePath: "/dokumentasi%20cafe.png",
    demoUrl: null,
    repositoryUrl: "https://github.com/ErfanMaulana/Kasir-CafeEngineering",
    category: "web",
    sortOrder: 2,
  },
];
