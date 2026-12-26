"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import gsap from "gsap";
import { FiDownload, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const KEYWORDS = ["create", "break", "fix", "build"];

const CONTACTS = {
  github: "https://github.com/LAKSHYA9941",
  linkedin: "https://linkedin.com/in/lakshya-sharma-35817926a",
  email: "mailto:lakshyasharma.9.0.1.2.3@gmail.com",
  resume: "/Lakshya_Sharma_Resume.pdf",
};

export default function LandingSection() {
  const keywordRef = useRef(null);
  const [wordIndex, setWordIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const el = keywordRef.current;
    if (!el) return;

    let cancelled = false;
    let timer;
    let index = 0;

    const cycle = () => {
      if (cancelled) return;

      gsap.to(el, {
        y: -10,
        opacity: 0,
        duration: 0.22,
        ease: "power2.in",
        onComplete: () => {
          if (cancelled) return;
          index = (index + 1) % KEYWORDS.length;
          setWordIndex(index);
          requestAnimationFrame(() => {
            if (cancelled) return;
            gsap.fromTo(
              el,
              { y: 12, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.35, ease: "back.out(1.6)" }
            );
          });
        },
      });

      timer = setTimeout(cycle, 1700);
    };

    timer = setTimeout(cycle, 1700);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      gsap.killTweensOf(el);
    };
  }, [reduceMotion]);

  return (
    <section className="relative overflow-hidden pt-[calc(var(--spacing-nav)+2rem)] pb-16 md:pb-24">
      <div className="grid-overlay" aria-hidden="true" />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
          {/* Text content. Comes first on mobile so the name and role are visible at once. */}
          <div className="min-w-0 flex-1">
            <div className="border-l-2 border-accent pl-5 sm:pl-6">
              <h1>
                <span className="block break-words font-extrabold text-[clamp(38px,7vw,80px)] leading-[1.05] tracking-tight text-highlight">
                  Lakshya Sharma
                </span>
                <span className="mt-2 block text-[clamp(22px,3.2vw,36px)] font-bold tracking-tight text-accent">
                  AI Full Stack Engineer
                </span>
                <span className="mt-5 block text-[clamp(20px,2.6vw,30px)] font-semibold leading-snug tracking-tight text-primary">
                  I{" "}
                  <span className="inline-block min-w-[3.4em] text-center text-accent">
                    <span ref={keywordRef} className="inline-block">
                      {reduceMotion ? KEYWORDS[3] : KEYWORDS[wordIndex]}
                    </span>
                  </span>{" "}
                  products that ship.
                </span>
              </h1>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent-subtle px-3.5 py-1.5 text-xs font-medium text-primary">
              <span className="pulse-dot" aria-hidden="true" />
              Open to AI Full Stack roles · Delhi NCR or remote
            </p>

            <p className="mt-6 max-w-[620px] text-base leading-relaxed text-primary md:text-lg">
              I build LLM products that stay reliable: agents with guardrails,
              prompts with evals, and apps with real backends.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={CONTACTS.resume}
                download
                className="btn-primary"
                id="hero-download-resume"
              >
                <FiDownload size={16} aria-hidden="true" />
                Resume
              </a>
              <a
                href={CONTACTS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                id="hero-github"
              >
                <FiGithub size={16} aria-hidden="true" />
                GitHub
              </a>
              <a
                href={CONTACTS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                id="hero-linkedin"
              >
                <FiLinkedin size={16} aria-hidden="true" />
                LinkedIn
              </a>
              <a href={CONTACTS.email} className="btn-ghost" id="hero-email">
                <FiMail size={16} aria-hidden="true" />
                Email
              </a>
            </div>
          </div>

          {/* Photo */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative mx-auto w-48 shrink-0 sm:w-64 lg:mx-0 lg:w-80"
          >
            <div
              className="pointer-events-none absolute -inset-2 rounded-3xl opacity-20 blur-2xl"
              style={{ background: "var(--color-accent)" }}
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border-2 border-accent/30 bg-surface shadow-[4px_4px_0px_var(--color-accent)]">
              <Image
                src="/myphoto.jpeg"
                alt="Portrait of Lakshya Sharma, AI Full Stack Engineer"
                fill
                sizes="(min-width: 1024px) 320px, (min-width: 640px) 256px, 192px"
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
