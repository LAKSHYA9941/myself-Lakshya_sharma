"use client";
import { motion } from "framer-motion";
import { EASE, useRevealInView } from "./Reveal";
import useReducedMotionSafe from "./useReducedMotionSafe";

export default function WipeSection({
  id,
  theme = "light",
  prev = "dark",
  className = "",
  innerClassName = "",
  children,
}) {
  const reduce = useReducedMotionSafe();
  const [ref, inView] = useRevealInView(0.08);
  const previousBackground = prev === "dark" ? "#0A0A0A" : "#FFFFFF";
  const open = inView || reduce;

  return (
    <section
      id={id}
      data-theme={theme}
      style={{ backgroundColor: previousBackground }}
      className={`relative ${className}`}
    >
      <motion.div
        ref={ref}
        initial={reduce ? false : { clipPath: "inset(0% 0% 100% 0%)" }}
        animate={{
          clipPath: open ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
        }}
        transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}
        className={`bg-bg text-fg ${innerClassName}`}
      >
        {children}
      </motion.div>
    </section>
  );
}
