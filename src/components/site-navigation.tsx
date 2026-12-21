"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/language-provider";
import type { Locale } from "@/i18n/locale";

const navigationIds = ["home", "about", "journey", "projects", "contact"] as const;

export function SiteNavigation() {
  const [activeSection, setActiveSection] = useState("home");
  const { locale, messages, setLocale } = useLanguage();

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

    for (const id of navigationIds) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="nav-pill" aria-label={messages.navigation.mainNavigation}>
      {navigationIds.map((id) => (
        <a
          className={activeSection === id ? "is-active" : undefined}
          href={`#${id}`}
          key={id}
          aria-current={activeSection === id ? "location" : undefined}
          aria-label={id === "home" ? messages.navigation.home : undefined}
        >
          {id === "home" && <span aria-hidden="true">⌂</span>}
          <span className={id === "home" ? "nav-home-label" : undefined}>
            {messages.navigation[id]}
          </span>
        </a>
      ))}
      <div
        className="language-switcher"
        role="group"
        aria-label={messages.navigation.languageSwitcher}
      >
        {(["en", "id"] as const).map((language: Locale) => (
          <button
            aria-label={
              language === "en"
                ? messages.navigation.switchToEnglish
                : messages.navigation.switchToIndonesian
            }
            aria-pressed={locale === language}
            className={locale === language ? "is-active" : undefined}
            key={language}
            onClick={() => setLocale(language)}
            type="button"
          >
            {language.toUpperCase()}
          </button>
        ))}
      </div>
    </nav>
  );
}
