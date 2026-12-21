"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useScrollLock } from "@/components/smooth-scroll-provider";
import { useLanguage } from "@/i18n/language-provider";

const SESSION_KEY = "portfolio-preloader-seen";
const COUNT_DURATION = 2100;
const EXIT_DURATION = 460;

export function PortfolioPreloader() {
  const { locale, messages } = useLanguage();
  const acquireScrollLock = useScrollLock();
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const shouldShowRef = useRef<boolean | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const exitingRef = useRef(false);
  const skipButtonRef = useRef<HTMLButtonElement>(null);

  const dismiss = useCallback(() => {
    if (exitingRef.current) return;

    exitingRef.current = true;
    if (animationFrameRef.current !== null) {
      window.cancelAnimationFrame(animationFrameRef.current);
    }

    setIsExiting(true);
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    timerRef.current = window.setTimeout(
      () => setIsVisible(false),
      reducedMotion ? 0 : EXIT_DURATION,
    );
  }, []);

  useEffect(() => {
    if (shouldShowRef.current === null) {
      shouldShowRef.current =
        window.sessionStorage.getItem(SESSION_KEY) === null;
    }

    if (!shouldShowRef.current) return;

    window.sessionStorage.setItem(SESSION_KEY, "true");
    setIsVisible(true);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion) {
      timerRef.current = window.setTimeout(() => {
        setProgress(100);
        dismiss();
      }, 120);
    } else {
      const startTime = performance.now();
      const updateProgress = (now: number) => {
        const nextProgress = Math.min(
          ((now - startTime) / COUNT_DURATION) * 100,
          100,
        );
        setProgress(nextProgress);

        if (nextProgress < 100) {
          animationFrameRef.current =
            window.requestAnimationFrame(updateProgress);
        } else {
          timerRef.current = window.setTimeout(dismiss, 120);
        }
      };

      animationFrameRef.current =
        window.requestAnimationFrame(updateProgress);
    }

    return () => {
      if (animationFrameRef.current !== null) {
        window.cancelAnimationFrame(animationFrameRef.current);
      }
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [dismiss]);

  useEffect(() => {
    if (isVisible) skipButtonRef.current?.focus();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;
    return acquireScrollLock();
  }, [acquireScrollLock, isVisible]);

  if (!isVisible) return null;

  const phaseIndex = Math.min(Math.floor(progress / 34), 2);
  const displayedProgress = Math.round(progress);

  return (
    <div
      aria-label={messages.preloader.title}
      aria-modal="true"
      className={`portfolio-preloader${isExiting ? " is-exiting" : ""}`}
      onKeyDown={(event) => {
        if (event.key === "Escape") dismiss();
        if (event.key === "Tab") {
          event.preventDefault();
          skipButtonRef.current?.focus();
        }
      }}
      role="dialog"
    >
      <header className="preloader-header">
        <p className="preloader-brand">PORTFOLIO — Erfan Eka Maulana</p>
        <button
          className="preloader-skip"
          onClick={dismiss}
          ref={skipButtonRef}
          type="button"
        >
          {messages.preloader.skip} <span aria-hidden="true">↗</span>
        </button>
      </header>

      <div className="preloader-center">
        <p aria-live="polite" className="preloader-phase" lang={locale}>
          <span key={messages.preloader.phases[phaseIndex]}>
            {messages.preloader.phases[phaseIndex]}
          </span>
        </p>
      </div>

      <footer className="preloader-footer">
        <div className="preloader-progress-group">
          <p className="preloader-progress-label">
            {messages.preloader.loading}
          </p>
          <div
            aria-label={messages.preloader.loading}
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={displayedProgress}
            className="preloader-progress-track"
            role="progressbar"
          >
            <span
              className="preloader-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <p aria-hidden="true" className="preloader-counter">
          {String(displayedProgress).padStart(3, "0")}
        </p>
      </footer>
    </div>
  );
}
