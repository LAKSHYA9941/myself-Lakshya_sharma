"use client";
import { motion, useReducedMotion } from "framer-motion";
import GithubContributions from "../components/GithubContributions";

const paragraphs = [
  "I am Lakshya Sharma, an AI Full Stack Engineer based in Delhi.",
  "I finished my BCA at Maharaja Surajmal Institute in 2024 and I build AI products on my own, from the database to the UI.",
  "I care about evals and guardrails, because an AI product is only useful when it is reliable.",
  "I measure what I build, show the numbers, and ship it.",
];

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full max-w-[1200px] mx-auto px-6">
      <p className="section-label">{"// 01 About"}</p>
      <h2 className="section-title mb-8">About</h2>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="project-fill-target glass-card p-8 md:p-12 lg:p-16"
      >
        <div className="space-y-5 max-w-[760px] mx-auto text-center">
          {paragraphs.map((text, i) => (
            <p
              key={i}
              className="text-base md:text-lg text-primary leading-relaxed text-center"
            >
              {text}
            </p>
          ))}

          <p className="text-sm font-mono text-muted pt-6 mt-6 border-t border-glass-border text-center">
            BCA, Maharaja Surajmal Institute, 2024, CGPA 8.1
          </p>
        </div>
      </motion.div>

      <GithubContributions username="LAKSHYA9941" />
    </div>
  );
}
