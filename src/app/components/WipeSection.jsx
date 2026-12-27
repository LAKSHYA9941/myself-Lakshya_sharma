"use client";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "./Reveal";

export default function WipeSection({
  id,
  theme = "light",
  prev = "dark",
  className = "",
  innerClassName = "",
  children,
}) {
  const reduce = useReducedMotion();
  const previousBackground = prev === "dark" ? "#0A0A0A" : "#FFFFFF";

  return (
    <section
      id={id}
      data-theme={theme}
      style={{ backgroundColor: previousBackground }}
      className={`relative ${className}`}
    >
      <motion.div
        initial={reduce ? false : { clipPath: "inset(0% 0% 100% 0%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.6, ease: EASE }}
        className={`bg-bg text-fg ${innerClassName}`}
      >
        {children}
      </motion.div>
    </section>
  );
}
