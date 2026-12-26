"use client";
import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { EASE } from "./Reveal";

const STATS = [
  { value: 77.5, decimals: 1, suffix: "%", label: "Eval accuracy" },
  { value: 100, decimals: 0, suffix: "%", label: "Valid SQL" },
  { value: 57, decimals: 0, suffix: "", label: "API endpoints" },
  { value: 31, decimals: 0, suffix: "", label: "Screens" },
];

export default function ProofStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (!inView || reduce) return undefined;
    const controls = animate(0, 1, {
      duration: 0.7,
      ease: EASE,
      onUpdate: (value) => setProgress(value),
    });
    return () => controls.stop();
  }, [inView, reduce]);

  return (
    <section aria-labelledby="proof-title" className="border-t border-[#262626]">
      <h2 id="proof-title" className="sr-only">
        Proof in numbers
      </h2>
      <div
        ref={ref}
        className="wrap grid grid-cols-2 gap-x-8 lg:grid-cols-4 lg:gap-x-0"
      >
        {STATS.map((stat, index) => (
          <div
            key={stat.label}
            className={`py-8 md:py-10 ${
              index % 2 === 1
                ? "border-l border-[#262626] pl-6 lg:pl-8"
                : ""
            } ${index > 0 ? "lg:border-l lg:border-[#262626] lg:pl-8" : ""}`}
          >
            <span className="num block font-serif text-[clamp(3rem,6vw,5.5rem)] leading-[0.9] tracking-[-0.02em] text-white">
              {(stat.value * Math.min(progress, 1)).toFixed(stat.decimals)}
              {stat.suffix}
            </span>
            <span className="mono-label mt-3 block text-[#A3A3A3]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
