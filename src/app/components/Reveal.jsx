"use client";
import { useEffect, useRef, useState } from "react";

export const EASE = [0.16, 1, 0.3, 1];

// Scroll reveal state. Content is visible by default in CSS; the hidden start
// state only exists under html.js-ready (see globals.css). This hook turns the
// state on and can not get stuck:
// - it checks the element rect on scroll, resize, load and font load;
// - an IntersectionObserver covers scroll containers and programmatic jumps;
// - an element already above the viewport is revealed at once;
// - a timeout after mount catches anything the listeners missed.
export function useRevealInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (inView) return undefined;
    const el = ref.current;
    if (!el) return undefined;

    let raf = 0;
    let done = false;

    const measure = () => {
      raf = 0;
      if (done) return;
      const current = ref.current;
      if (!current) return;
      const rect = current.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      // Reveal once the top enters the lower part of the viewport, or when the
      // element is already above the viewport (fast scroll, restored scroll).
      if (rect.top < vh * 0.92 || rect.bottom <= 0) {
        done = true;
        setInView(true);
      }
    };

    const schedule = () => {
      if (!raf && !done) raf = requestAnimationFrame(measure);
    };

    const finish = () => {
      if (done) return;
      done = true;
      setInView(true);
    };

    schedule();
    const failsafe = window.setTimeout(measure, 1200);

    let observer;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) finish();
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0 }
      );
      observer.observe(el);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    window.addEventListener("orientationchange", schedule);
    if (document.fonts?.ready) {
      document.fonts.ready.then(schedule).catch(() => {});
    }

    return () => {
      observer?.disconnect();
      window.clearTimeout(failsafe);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
      window.removeEventListener("orientationchange", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [inView]);

  return [ref, inView];
}

export function MaskLines({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
}) {
  const [ref, inView] = useRevealInView();

  return (
    <span ref={ref} className={className}>
      {lines.map((line, index) => (
        <span key={index} className="mask-line">
          <span
            className={`mask-line-inner ${inView ? "is-in" : ""} ${lineClassName}`}
            style={{ transitionDelay: `${delay + index * 0.08}s` }}
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}

export function Reveal({ children, className = "", delay = 0 }) {
  const [ref, inView] = useRevealInView();

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
