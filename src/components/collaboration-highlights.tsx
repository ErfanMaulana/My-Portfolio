"use client";

import { useRef } from "react";
import { useLanguage } from "@/i18n/language-provider";

export function CollaborationHighlights() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { messages } = useLanguage();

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
      <div className="section-heading-row" data-reveal>
        <div>
          <p className="eyebrow">{messages.highlights.eyebrow}</p>
          <h2 className="section-title" id="highlights-title">
            {messages.highlights.title}
          </h2>
        </div>
        <div
          className="highlight-controls"
          aria-label={messages.highlights.regionLabel}
        >
          <button
            type="button"
            aria-label={messages.highlights.previous}
            onClick={() => moveTrack(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label={messages.highlights.next}
            onClick={() => moveTrack(1)}
          >
            →
          </button>
        </div>
      </div>
      <div
        data-reveal
        className="highlight-track"
        ref={trackRef}
        role="region"
        aria-label={messages.highlights.regionLabel}
        tabIndex={0}
      >
        {messages.highlights.cards.map((highlight) => (
          <article
            className="highlight-card"
            data-reveal
            data-reveal-stagger
            key={highlight.index}
          >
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
