"use client";
import { useEffect } from "react";
import gsap from "gsap";

// Solve cubic-bezier(0.16, 1, 0.3, 1) so Lenis uses the same curve as the UI.
function sample(t, p1, p2) {
  const u = 1 - t;
  return 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t;
}

function journalEase(t) {
  let low = 0;
  let high = 1;
  for (let i = 0; i < 20; i += 1) {
    const mid = (low + high) / 2;
    if (sample(mid, 0.16, 0.3) < t) low = mid;
    else high = mid;
  }
  return sample((low + high) / 2, 1, 1);
}

export default function SmoothScrollProvider({ children }) {
  useEffect(() => {
    const root = document.documentElement;

    // The inline script in layout.js adds js-ready before first paint so the
    // reveal start state does not flash. Here we confirm that React hydrated.
    root.classList.add("js-ready", "js-live");

    let lenis = null;
    let tick = null;
    let disposed = false;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const initLenis = async () => {
      try {
        const mod = await import("@studio-freight/lenis");
        if (disposed) return;
        const Lenis = mod.default || mod;
        lenis = new Lenis({
          duration: 0.7,
          smoothWheel: true,
          smoothTouch: false,
          gestureOrientation: "vertical",
          easing: journalEase,
          autoRaf: false,
        });

        window.lenis = lenis;

        // Lenis and GSAP share one ticker, and lag smoothing is off so a
        // stalled frame does not jump the scroll.
        tick = (time) => {
          lenis?.raf(time * 1000);
        };
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
      } catch {
        // Smooth scroll is optional. Native scroll still works.
      }
    };

    if (!prefersReducedMotion) {
      const idleCallback =
        window.requestIdleCallback || ((cb) => setTimeout(cb, 1));
      idleCallback(initLenis);
    }

    return () => {
      disposed = true;
      if (tick) gsap.ticker.remove(tick);
      try {
        lenis?.destroy();
      } catch {
        // The instance may already be gone.
      }
      window.lenis = null;
      root.classList.remove("js-live");
    };
  }, []);

  return <>{children}</>;
}
