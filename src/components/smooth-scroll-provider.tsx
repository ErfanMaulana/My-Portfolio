"use client";

import Lenis from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";

type SmoothScrollContextValue = {
  acquireScrollLock: () => () => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

function getAnchorTarget(link: HTMLAnchorElement) {
  if (!link.hash) return null;

  const url = new URL(link.href, window.location.href);
  if (
    url.origin !== window.location.origin ||
    url.pathname !== window.location.pathname ||
    url.search !== window.location.search
  ) {
    return null;
  }

  let id: string;
  try {
    id = decodeURIComponent(url.hash.slice(1));
  } catch {
    return null;
  }

  const target = document.getElementById(id);
  return target ? { target, hash: url.hash } : null;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const lockTokensRef = useRef(new Set<symbol>());
  const previousOverflowRef = useRef<string | null>(null);

  const acquireScrollLock = useCallback(() => {
    const token = Symbol("scroll-lock");
    const wasUnlocked = lockTokensRef.current.size === 0;
    lockTokensRef.current.add(token);

    if (wasUnlocked) {
      previousOverflowRef.current = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      lenisRef.current?.stop();
    }

    let released = false;
    return () => {
      if (released) return;
      released = true;
      lockTokensRef.current.delete(token);

      if (lockTokensRef.current.size === 0) {
        document.body.style.overflow = previousOverflowRef.current ?? "";
        previousOverflowRef.current = null;
        lenisRef.current?.start();
      }
    };
  }, []);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const lockTokens = lockTokensRef.current;
    let animationFrame = 0;
    let lenis: Lenis | null = null;
    let handleAnchorClick: ((event: MouseEvent) => void) | null = null;
    let handlePopState: (() => void) | null = null;

    const scrollToTarget = (instance: Lenis, target: HTMLElement) => {
      // Lenis applies the target's CSS scroll-margin-top as its scroll offset.
      instance.scrollTo(target, { immediate: false });
    };

    const startLenis = () => {
      if (motionPreference.matches || lenis) return;

      const instance = new Lenis({
        autoRaf: false,
        respectReducedMotion: true,
      });
      lenis = instance;
      lenisRef.current = instance;

      const raf = (time: number) => {
        instance.raf(time);
        animationFrame = window.requestAnimationFrame(raf);
      };
      animationFrame = window.requestAnimationFrame(raf);

      handleAnchorClick = (event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        const eventTarget = event.target;
        if (!(eventTarget instanceof Element)) return;

        const link = eventTarget.closest<HTMLAnchorElement>("a[href]");
        if (
          !link ||
          link.hasAttribute("download") ||
          (link.target && link.target !== "_self")
        ) {
          return;
        }

        const anchor = getAnchorTarget(link);
        if (!anchor) return;

        event.preventDefault();
        window.history.pushState(null, "", anchor.hash);
        scrollToTarget(instance, anchor.target);
      };

      handlePopState = () => {
        if (!window.location.hash) {
          instance.scrollTo(0, { immediate: false });
          return;
        }

        const url = new URL(window.location.href);
        const link = document.createElement("a");
        link.href = url.href;
        const anchor = getAnchorTarget(link);
        if (anchor) scrollToTarget(instance, anchor.target);
      };

      document.addEventListener("click", handleAnchorClick);
      window.addEventListener("popstate", handlePopState);

      if (lockTokens.size > 0) instance.stop();
    };

    const stopLenis = () => {
      if (!lenis) return;

      window.cancelAnimationFrame(animationFrame);
      if (handleAnchorClick) {
        document.removeEventListener("click", handleAnchorClick);
      }
      if (handlePopState) {
        window.removeEventListener("popstate", handlePopState);
      }
      lenis.destroy();
      lenis = null;
      lenisRef.current = null;
    };

    const handleMotionPreferenceChange = () => {
      if (motionPreference.matches) stopLenis();
      else startLenis();
    };

    startLenis();
    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange,
      );
      stopLenis();
      if (lockTokens.size > 0) {
        document.body.style.overflow = previousOverflowRef.current ?? "";
        previousOverflowRef.current = null;
        lockTokens.clear();
      }
    };
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ acquireScrollLock }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useScrollLock() {
  const context = useContext(SmoothScrollContext);
  if (!context) {
    throw new Error("useScrollLock must be used within SmoothScrollProvider");
  }

  return context.acquireScrollLock;
}
