"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CollaborationHighlights } from "@/components/collaboration-highlights";
import { CredentialsGallery } from "@/components/credentials-gallery";
import { ProjectGallery } from "@/components/project-gallery";
import { PortfolioPath } from "@/components/portfolio-path";
import { SiteNavigation } from "@/components/site-navigation";
import { SocialIcon, type SocialPlatform } from "@/components/social-icon";
import { TechStack } from "@/components/tech-stack";
import { useLanguage } from "@/i18n/language-provider";
import type { Project } from "@/types/portfolio";

type PortfolioContentProps = {
  projects: Project[];
};

const socialLinks = [
  {
    href: "https://github.com/ErfanMaulana",
    platform: "github",
  },
  {
    href: "https://www.linkedin.com/in/erfan-maulana-7a94a42b2/",
    platform: "linkedin",
  },
  {
    href: "https://instagram.com/erfanmaulana89",
    platform: "instagram",
  },
  {
    href: "mailto:erf4nmaulana@gmail.com",
    platform: "email",
  },
] satisfies { href: string; platform: SocialPlatform }[];

const experienceTools = ["Figma", "Canva", "VS Code", "Scratch"];
const emailAddress = "erf4nmaulana@gmail.com";

export function PortfolioContent({ projects }: PortfolioContentProps) {
  const { messages } = useLanguage();
  const mainRef = useRef<HTMLElement>(null);
  const [copyStatus, setCopyStatus] = useState<"copied" | "error" | null>(
    null,
  );
  const copyTimerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    },
    [],
  );

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let observer: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;

    if (!reducedMotion.matches && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const element = entry.target as HTMLElement;
            element.dataset.revealed = "true";
            observer?.unobserve(element);
          }
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );

      const observeRevealElement = (element: HTMLElement) => {
        if (element.hasAttribute("data-reveal-stagger")) {
          const siblings = Array.from(
            element.parentElement?.children ?? [],
          ).filter((sibling) => sibling.hasAttribute("data-reveal-stagger"));
          element.style.setProperty(
            "--reveal-delay",
            `${Math.max(0, siblings.indexOf(element)) * 55}ms`,
          );
        }
        observer?.observe(element);
      };

      main.classList.add("has-scroll-reveal");
      main
        .querySelectorAll<HTMLElement>("[data-reveal]")
        .forEach(observeRevealElement);
      mutationObserver = new MutationObserver((records) => {
        for (const record of records) {
          for (const node of record.addedNodes) {
            if (!(node instanceof HTMLElement)) continue;
            if (node.matches("[data-reveal]")) observeRevealElement(node);
            node
              .querySelectorAll<HTMLElement>("[data-reveal]")
              .forEach(observeRevealElement);
          }
        }
      });
      mutationObserver.observe(main, { childList: true, subtree: true });
    }

    const hero = main.querySelector<HTMLElement>(".hero");
    const heroImage = main.querySelector<HTMLElement>(".hero-image");
    const heroName = main.querySelector<HTMLElement>(".hero-name");
    let parallaxFrame: number | null = null;

    const updateParallax = () => {
      parallaxFrame = null;
      if (!hero || !heroImage || !heroName) return;

      if (reducedMotion.matches) {
        heroImage.style.setProperty("--hero-image-parallax", "0px");
        heroName.style.setProperty("--hero-name-parallax", "0px");
        return;
      }

      const progress = Math.min(window.scrollY, hero.offsetHeight);
      const offset = Math.min(progress * 0.035, 18);
      heroImage.style.setProperty("--hero-image-parallax", `${offset}px`);
      heroName.style.setProperty("--hero-name-parallax", `${-offset * 0.55}px`);
    };

    const scheduleParallax = () => {
      if (parallaxFrame !== null) return;
      parallaxFrame = window.requestAnimationFrame(updateParallax);
    };

    window.addEventListener("scroll", scheduleParallax, { passive: true });
    window.addEventListener("resize", scheduleParallax);
    reducedMotion.addEventListener("change", scheduleParallax);
    scheduleParallax();

    return () => {
      observer?.disconnect();
      mutationObserver?.disconnect();
      main.classList.remove("has-scroll-reveal");
      window.removeEventListener("scroll", scheduleParallax);
      window.removeEventListener("resize", scheduleParallax);
      reducedMotion.removeEventListener("change", scheduleParallax);
      if (parallaxFrame !== null) {
        window.cancelAnimationFrame(parallaxFrame);
      }
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setCopyStatus(null), 2400);
  }

  return (
    <main ref={mainRef}>
      <SiteNavigation />
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">{messages.hero.eyebrow}</p>
          <h1 className="hero-name" id="hero-title">
            ERFAN
          </h1>
        </div>

        <div className="hero-portrait">
          <Image
            src="/profil.png"
            alt={messages.hero.portraitAlt}
            width={2880}
            height={1620}
            preload
            fetchPriority="high"
            quality={100}
            sizes="(max-width: 640px) 161svh, 160svh"
            className="hero-image"
          />
        </div>
        <div className="hero-fade" aria-hidden="true" />

        <p className="hero-note hero-note-left">{messages.hero.noteLeft}</p>
        <p className="hero-note hero-note-right">{messages.hero.noteRight}</p>

        <div className="hero-bottom">
          <span>{messages.hero.location}</span>
          <a href="#about">
            {messages.hero.scroll} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <section
        className="about section-wrap"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="about-heading" data-reveal>
          <p className="eyebrow">{messages.about.eyebrow}</p>
          <h2 className="section-title" id="about-title">
            {messages.about.title}
          </h2>
          <a className="text-link" href="#journey">
            {messages.about.cta} <span aria-hidden="true">↘</span>
          </a>
        </div>

        <div className="about-content" data-reveal>
          <div className="about-photo">
            <Image
              src="/profil.png"
              alt={messages.about.photoAlt}
              fill
              sizes="(max-width: 760px) 100vw, 48vw"
              className="about-image"
            />
            <span className="photo-caption">{messages.about.photoCaption}</span>
          </div>
          <div className="about-copy">
            {messages.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="about-facts">
              {messages.about.values.map((value) => (
                <span key={value.number}>
                  <strong>{value.number}</strong> {value.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PortfolioPath projectCount={projects.length} />

      <section
        className="journey section-wrap"
        id="journey"
        aria-labelledby="journey-title"
      >
        <div className="section-heading-row" data-reveal>
          <div>
            <p className="eyebrow">{messages.journey.eyebrow}</p>
            <h2 className="section-title" id="journey-title">
              {messages.journey.title}
            </h2>
          </div>
          <p className="section-aside">{messages.journey.description}</p>
        </div>

        <div className="journey-grid">
          <article
            className="journey-card"
            data-reveal
            data-reveal-stagger
            id="experience"
          >
            <div className="journey-card-top">
              <span className="card-icon" aria-hidden="true">
                ↗
              </span>
              <span className="journey-date">
                {messages.journey.experience.period}
              </span>
            </div>
            <p className="eyebrow">{messages.journey.experience.eyebrow}</p>
            <h3>{messages.journey.experience.title}</h3>
            <p className="journey-place">
              {messages.journey.experience.place}
            </p>
            <ul>
              {messages.journey.experience.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div
              className="tag-row"
              aria-label={messages.journey.experience.toolsLabel}
            >
              {experienceTools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </article>

          <article
            className="journey-card education-card"
            data-reveal
            data-reveal-stagger
            id="education"
          >
            <div className="journey-card-top">
              <span className="card-icon" aria-hidden="true">
                ✳
              </span>
              <span className="journey-date">
                {messages.journey.education.period}
              </span>
            </div>
            <p className="eyebrow">{messages.journey.education.eyebrow}</p>
            <h3>{messages.journey.education.title}</h3>
            <p className="journey-place">
              {messages.journey.education.place}
            </p>
            <p className="education-copy">
              {messages.journey.education.description}
            </p>
            <div className="tag-row">
              {messages.journey.education.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        </div>
      </section>

      <TechStack projects={projects} />

      <ProjectGallery projects={projects} />

      <CollaborationHighlights />

      <CredentialsGallery />

      <section className="faq section-wrap" aria-labelledby="faq-title">
        <div className="faq-intro" data-reveal>
          <p className="eyebrow">{messages.faq.eyebrow}</p>
          <h2 className="section-title" id="faq-title">
            {messages.faq.title}
          </h2>
          <p>{messages.faq.intro}</p>
        </div>
        <div className="faq-list" data-reveal>
          {messages.faq.items.map((item, index) => (
            <details
              className="faq-item"
              data-reveal
              data-reveal-stagger
              key={item.question}
              open={index === 0}
            >
              <summary>{item.question}</summary>
              <p>
                {item.answer}
                {index === messages.faq.items.length - 1 && (
                  <>
                    {" "}
                    <a href="mailto:erf4nmaulana@gmail.com">
                      {messages.faq.contactLinkLabel}
                    </a>
                    .
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>

      <div aria-hidden="true" className="marquee-band" data-reveal>
        <div className="marquee-track">
          {[0, 1, 2, 3].map((item) => (
            <span className="marquee-phrase" key={item}>
              {item % 2 === 0
                ? messages.marquee.phrases[0]
                : messages.marquee.phrases[1]}
              <i>✳</i>
            </span>
          ))}
        </div>
      </div>

      <section
        className="contact section-wrap"
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className="contact-panel" data-reveal>
          <div className="contact-swoop" aria-hidden="true" />
          <p className="eyebrow">{messages.contact.eyebrow}</p>
          <h2 id="contact-title">
            {messages.contact.titleLineOne}
            <br />
            {messages.contact.titleLineTwo}
          </h2>
          <p className="contact-copy">{messages.contact.description}</p>
          <div className="contact-actions">
            <a className="button button-dark" href={`mailto:${emailAddress}`}>
              {messages.contact.button} <span aria-hidden="true">↗</span>
            </a>
            <button
              className="button button-quiet"
              onClick={copyEmail}
              type="button"
            >
              {messages.contact.copyEmail} <span aria-hidden="true">↗</span>
            </button>
            <a
              className="button button-outline-light"
              href="/CV%20Erfan_Eka_Maulana.pdf"
              rel="noreferrer"
              target="_blank"
            >
              {messages.contact.viewResume} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p aria-live="polite" className="copy-feedback" role="status">
            {copyStatus === "copied"
              ? messages.contact.copied
              : copyStatus === "error"
                ? messages.contact.copyError
                : ""}
          </p>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <a className="footer-name" href="#home">
            Erfan Eka Maulana
          </a>
          <p>
            {messages.footer.role}
            <br />
            {messages.footer.location}
          </p>
          <div
            className="footer-socials"
            aria-label={messages.footer.socialLinksLabel}
          >
            {socialLinks.map((link) => {
              const label = messages.footer.socialLabels[link.platform];

              return (
                <a
                  key={link.platform}
                  href={link.href}
                  target={link.platform === "email" ? undefined : "_blank"}
                  rel={link.platform === "email" ? undefined : "noreferrer"}
                  aria-label={label}
                  title={label}
                >
                  <SocialIcon platform={link.platform} />
                </a>
              );
            })}
          </div>
        </div>
        <div className="footer-bottom">
          <span>{messages.footer.copyright}</span>
          <a href="/CV%20Erfan_Eka_Maulana.pdf" download>
            {messages.footer.downloadCv} <span aria-hidden="true">↓</span>
          </a>
          <a href="#home">
            {messages.footer.backToTop} <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </main>
  );
}
