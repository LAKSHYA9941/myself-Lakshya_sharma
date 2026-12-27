"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useRevealInView } from "./Reveal";
import useReducedMotionSafe from "./useReducedMotionSafe";
import HeroTerminal from "./HeroTerminal";
import ProofStrip from "./ProofStrip";
import { SITE } from "../data/site";

const WORDS = ["create", "break", "fix", "build"];

export default function LandingSection() {
  const reduce = useReducedMotionSafe();
  const [heroRef, heroIn] = useRevealInView();
  const wordRef = useRef(null);
  const slotRef = useRef(null);
  const measurerRef = useRef(null);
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
    const slot = slotRef.current;
    const measurer = measurerRef.current;
    if (!el || !slot || !measurer) return undefined;

    let cancelled = false;
    let timer;
    let index = 0;

    // Each word is measured in the same font, so the slot can be tweened to
    // the exact width of the incoming word.
    const widths = () =>
      Array.from(measurer.children).map(
        (node) => node.getBoundingClientRect().width
      );

    const setSlotWidth = () => {
      const width = widths()[index];
      if (width) gsap.set(slot, { width });
    };

    setSlotWidth();
    if (document.fonts?.ready) {
      document.fonts.ready.then(setSlotWidth).catch(() => {});
    }
    window.addEventListener("resize", setSlotWidth);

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
            const width = widths()[index];
            if (width) {
              gsap.to(slot, {
                width,
                duration: 0.35,
                ease: "expo.out",
                overwrite: "auto",
              });
            }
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
      window.removeEventListener("resize", setSlotWidth);
      gsap.killTweensOf([el, slot]);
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
          ref={heroRef}
          id="hero-title"
          className="font-serif text-[clamp(4rem,14vw,13rem)] leading-[0.9] tracking-[-0.03em]"
        >
          <span className="mask-line">
            <span className={`mask-line-inner ${heroIn ? "is-in" : ""}`}>
              Lakshya
            </span>
          </span>
          <span className="mask-line md:pl-[12%]">
            <span
              className={`mask-line-inner italic ${heroIn ? "is-in" : ""}`}
              style={{ transitionDelay: "0.08s" }}
            >
              Sharma
            </span>
          </span>
        </h1>

        <p
          className={`reveal mono-label mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-white ${
            heroIn ? "is-in" : ""
          }`}
          style={{ transitionDelay: "0.2s" }}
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
        </p>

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
                <a
                  href={SITE.resume}
                  download
                  data-cursor="link"
                  className="text-link"
                >
                  Resume <span aria-hidden="true">↓</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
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
                  data-cursor="link"
                  className="text-link"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  data-cursor="link"
                  className="text-link"
                >
                  Email <span aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-baseline justify-between gap-4 border-t border-[#262626] pt-5">
          <p className="relative font-serif text-[clamp(1.25rem,2vw,1.75rem)] italic leading-none">
            I{" "}
            <span ref={slotRef} className="inline-block whitespace-nowrap">
              <span ref={wordRef} className="inline-block whitespace-nowrap">
                {reduce ? "build" : WORDS[wordIndex]}
              </span>
            </span>{" "}
            products that ship.
            <span
              ref={measurerRef}
              aria-hidden="true"
              className="pointer-events-none invisible absolute left-0 top-0 whitespace-nowrap"
            >
              {WORDS.map((word) => (
                <span key={word} className="inline-block whitespace-nowrap">
                  {word}
                </span>
              ))}
            </span>
          </p>
          <p className="mono-label text-[#A3A3A3]">Portfolio / 2026</p>
        </div>
      </div>

      <ProofStrip />
    </section>
  );
}
