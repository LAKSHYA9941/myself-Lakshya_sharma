"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { EASE } from "./Reveal";
import useReducedMotionSafe from "./useReducedMotionSafe";
import HeroTerminal from "./HeroTerminal";
import ProofStrip from "./ProofStrip";
import { SITE } from "../data/site";

const WORDS = ["create", "break", "fix", "build"];

export default function LandingSection() {
  const reduce = useReducedMotionSafe();
  const wordRef = useRef(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (reduce) return undefined;
    const el = wordRef.current;
    if (!el) return undefined;

    let cancelled = false;
    let timer;
    let index = 0;

    const cycle = () => {
      if (cancelled) return;
      gsap.to(el, {
        y: "-0.55em",
        opacity: 0,
        duration: 0.4,
        ease: "expo.out",
        onComplete: () => {
          if (cancelled) return;
          index = (index + 1) % WORDS.length;
          setWordIndex(index);
          requestAnimationFrame(() => {
            if (cancelled) return;
            gsap.fromTo(
              el,
              { y: "0.55em", opacity: 0 },
              { y: 0, opacity: 1, duration: 0.5, ease: "expo.out" }
            );
          });
        },
      });
      timer = setTimeout(cycle, 2600);
    };

    timer = setTimeout(cycle, 2600);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      gsap.killTweensOf(el);
    };
  }, [reduce]);

  return (
    <section
      data-theme="dark"
      aria-labelledby="hero-title"
      className="bg-[#0A0A0A] text-white"
    >
      <div className="wrap pb-[clamp(3rem,6vw,5rem)] pt-[calc(3.5rem+clamp(2.5rem,6vw,5rem))]">
        <h1
          id="hero-title"
          className="font-serif text-[clamp(4rem,14vw,13rem)] leading-[0.9] tracking-[-0.03em]"
        >
          <span className="block overflow-hidden pb-[0.04em]">
            <motion.span
              className="block"
              initial={reduce ? false : { y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: reduce ? 0 : 0.7, ease: EASE }}
            >
              Lakshya
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.06em] md:pl-[12%]">
            <motion.span
              className="block italic"
              initial={reduce ? false : { y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : 0.08, ease: EASE }}
            >
              Sharma
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.2, ease: EASE }}
          className="mono-label mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-white"
        >
          <span>AI Full Stack Engineer</span>
          <span aria-hidden="true" className="text-[#737373]">
            /
          </span>
          <span>Delhi, IN</span>
          <span aria-hidden="true" className="text-[#737373]">
            /
          </span>
          <span className="num" suppressHydrationWarning>
            {time || "--:--:--"} IST
          </span>
        </motion.p>

        <div className="mt-10 grid-12 gap-y-10 md:mt-14">
          <div className="order-2 col-span-12 lg:order-1 lg:col-span-7">
            <HeroTerminal />
          </div>

          <div className="order-1 col-span-12 lg:order-2 lg:col-span-5 lg:pl-6">
            <p className="max-w-[44ch] text-[17px] leading-[1.6] text-[#E5E5E5] md:text-[18px]">
              I build LLM products that stay reliable: agents with guardrails,
              prompts with evals, and apps with real backends.
            </p>

            <p className="mono-label mt-6 text-[#A3A3A3]">{SITE.availability}</p>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              <li>
                <a href={SITE.resume} download className="text-link">
                  Resume <span aria-hidden="true">↓</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="text-link">
                  Email <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-baseline justify-between gap-4 border-t border-[#262626] pt-5">
          <p className="font-serif text-[clamp(1.25rem,2vw,1.75rem)] italic leading-none">
            I{" "}
            <span className="inline-block min-w-[3.4em] text-center">
              <span ref={wordRef} className="inline-block">
                {reduce ? "build" : WORDS[wordIndex]}
              </span>
            </span>{" "}
            products that ship.
          </p>
          <p className="mono-label text-[#A3A3A3]">Portfolio / 2026</p>
        </div>
      </div>

      <ProofStrip />
    </section>
  );
}
