"use client";

import { useRef } from "react";

const highlights = [
  {
    eyebrow: "PROJECT MANAGEMENT",
    title: "Menyatukan arah tim.",
    description:
      "Membagi tugas, menyusun timeline, dan memantau progres tim untuk proyek LSP SMKN 1 Ciamis.",
    index: "01",
  },
  {
    eyebrow: "FRONTEND DEVELOPMENT",
    title: "Mewujudkan desain ke web.",
    description:
      "Mengimplementasikan halaman Beranda, Kompetensi & Data Skema, dan Kontak dengan HTML dan CSS.",
    index: "02",
  },
  {
    eyebrow: "EDUCATION SUPPORT",
    title: "Mendukung proses belajar.",
    description:
      "Mengelola data peserta dan mendampingi fasilitator dalam pelatihan Koding dan Kecerdasan Artifisial.",
    index: "03",
  },
  {
    eyebrow: "FULL STACK DEVELOPMENT",
    title: "Membantu pemesanan lebih mudah.",
    description:
      "Mengembangkan website POS Cafe Engineering untuk mendukung pemesanan makanan dan minuman.",
    index: "04",
  },
];

export function CollaborationHighlights() {
  const trackRef = useRef<HTMLDivElement>(null);

  function moveTrack(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>(".highlight-card");
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const distance = card ? card.offsetWidth + gap : track.clientWidth;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    track.scrollBy({ left: direction * distance, behavior });
  }

  return (
    <section
      className="highlights section-wrap"
      aria-labelledby="highlights-title"
    >
      <div className="section-heading-row">
        <div>
          <p className="eyebrow">HIGHLIGHT KOLABORASI</p>
          <h2 className="section-title" id="highlights-title">
            Kontribusi nyata, dibangun bersama.
          </h2>
        </div>
        <div className="highlight-controls" aria-label="Navigasi highlight">
          <button
            type="button"
            aria-label="Highlight sebelumnya"
            onClick={() => moveTrack(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Highlight berikutnya"
            onClick={() => moveTrack(1)}
          >
            →
          </button>
        </div>
      </div>
      <div
        className="highlight-track"
        ref={trackRef}
        role="region"
        aria-label="Daftar highlight kolaborasi"
        tabIndex={0}
      >
        {highlights.map((highlight) => (
          <article className="highlight-card" key={highlight.index}>
            <div className="highlight-card-top">
              <span className="highlight-index">{highlight.index}</span>
              <span aria-hidden="true">↗</span>
            </div>
            <p className="eyebrow">{highlight.eyebrow}</p>
            <h3>{highlight.title}</h3>
            <p className="highlight-description">{highlight.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
