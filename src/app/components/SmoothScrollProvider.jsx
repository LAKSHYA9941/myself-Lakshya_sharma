"use client";
import { useEffect } from "react";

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
    let lenis = null;
    let rafId = null;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return undefined;

    const initLenis = async () => {
      try {
        const mod = await import("@studio-freight/lenis");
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

        const raf = (time) => {
          lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);

        const onVisibility = () => {
          if (document.hidden) {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = null;
          } else {
            rafId = requestAnimationFrame(raf);
          }
        };
        document.addEventListener("visibilitychange", onVisibility, {
          passive: true,
        });

        return () => {
          document.removeEventListener("visibilitychange", onVisibility);
        };
      } catch {
        return undefined;
      }
    };

    const idleCallback =
      window.requestIdleCallback || ((cb) => setTimeout(cb, 1));
    idleCallback(initLenis);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      try {
        lenis?.destroy();
      } catch {
        // The instance may already be gone.
      }
      window.lenis = null;
    };
  }, []);

  return <>{children}</>;
}
