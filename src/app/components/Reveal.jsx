"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import useReducedMotionSafe from "./useReducedMotionSafe";

export const EASE = [0.16, 1, 0.3, 1];

// Scroll-position based reveal. IntersectionObserver does not update while
// Lenis scrolls the window, so this checks the element rect on scroll instead.
export function useRevealInView(amount = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (inView) return undefined;
    const el = ref.current;
    if (!el) return undefined;

    let raf = 0;

    const measure = () => {
      raf = 0;
      const current = ref.current;
      if (!current) return;
      const rect = current.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const visible = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
      const span = Math.min(rect.height, vh);
      if (span > 0 && visible / span >= amount) {
        setInView(true);
      } else if (rect.height > vh && visible >= vh * 0.04) {
        setInView(true);
      }
    };

    const schedule = () => {
      if (raf) return;
      raf = requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("load", schedule);
    if (document.fonts?.ready) {
      document.fonts.ready.then(schedule).catch(() => {});
    }

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [amount, inView]);

  return [ref, inView];
}

export function MaskLines({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
}) {
  const reduce = useReducedMotionSafe();
  const [ref, inView] = useRevealInView(0.3);

  return (
    <span ref={ref} className={className}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={`block ${lineClassName}`}
            initial={reduce ? false : { y: "110%" }}
            animate={{ y: inView || reduce ? "0%" : "110%" }}
            transition={{
              duration: reduce ? 0 : 0.7,
              delay: reduce ? 0 : delay + index * 0.08,
              ease: EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function Reveal({ children, className = "", delay = 0 }) {
  const reduce = useReducedMotionSafe();
  const [ref, inView] = useRevealInView(0.2);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={
        inView || reduce
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 16 }
      }
      transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
