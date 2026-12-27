"use client";
import { useEffect, useRef } from "react";

export default function CursorDot() {
  const dotRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reduceMotion) return undefined;

    const dot = dotRef.current;
    const root = document.documentElement;
    if (!dot) return undefined;

    root.classList.add("has-dot-cursor");

    const onMove = (event) => {
      dot.style.opacity = "1";
      dot.style.transform = `translate3d(${event.clientX - 4}px, ${event.clientY - 4}px, 0)`;
    };

    const onLeave = () => {
      dot.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      root.classList.remove("has-dot-cursor");
    };
  }, []);

  return <div ref={dotRef} aria-hidden="true" className="dot-cursor" />;
}
