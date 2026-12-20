"use client";

import { useEffect, useState } from "react";

const navigationItems = [
  { id: "home", label: "Beranda" },
  { id: "about", label: "Tentang" },
  { id: "journey", label: "Perjalanan" },
  { id: "projects", label: "Proyek" },
  { id: "contact", label: "Kontak" },
];

export function SiteNavigation() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.2, 0.5] },
    );

    for (const { id } of navigationItems) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="nav-pill" aria-label="Navigasi utama">
      {navigationItems.map(({ id, label }) => (
        <a
          className={activeSection === id ? "is-active" : undefined}
          href={`#${id}`}
          key={id}
          aria-current={activeSection === id ? "location" : undefined}
          aria-label={id === "home" ? "Beranda" : undefined}
        >
          {id === "home" && <span aria-hidden="true">⌂</span>}
          <span className={id === "home" ? "nav-home-label" : undefined}>
            {label}
          </span>
        </a>
      ))}
    </nav>
  );
}
