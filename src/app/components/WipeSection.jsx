"use client";
import { useEffect, useState } from "react";
import { useRevealInView } from "./Reveal";

// The panel is visible by default. Under html.js-ready it starts closed and
// opens with a clip-path wipe when the section enters the viewport. Once the
// wipe ends the clip-path is removed, so fixed children (the Work preview)
// stay fixed to the viewport.
export default function WipeSection({
  id,
  theme = "light",
  prev = "dark",
  className = "",
  innerClassName = "",
  children,
}) {
  const [ref, inView] = useRevealInView();
  const [settled, setSettled] = useState(false);
  const previousBackground = prev === "dark" ? "#0A0A0A" : "#FFFFFF";

  useEffect(() => {
    if (!inView) return undefined;
    const timer = window.setTimeout(() => setSettled(true), 700);
    return () => window.clearTimeout(timer);
  }, [inView]);

  return (
    <section
      id={id}
      data-theme={theme}
      style={{ backgroundColor: previousBackground }}
      className={`relative ${className}`}
    >
      <div
        ref={ref}
        className={`wipe-panel bg-bg text-fg ${inView ? "is-in" : ""} ${
          settled ? "is-settled" : ""
        } ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
