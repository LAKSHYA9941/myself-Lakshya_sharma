"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { EASE } from "../components/Reveal";
import useReducedMotionSafe from "../components/useReducedMotionSafe";
import { PROJECTS, MORE_PROJECTS } from "../data/projects";

function Preview({ project }) {
  if (project.image) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#262626] bg-[#141414]">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 1024px) 360px, 100vw"
          className="object-cover object-top grayscale contrast-125"
        />
      </div>
    );
  }

  return (
    <div className="flex aspect-[4/3] w-full flex-col justify-between border border-[#262626] bg-[#0A0A0A] p-5 text-white md:p-6">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A3A3]">
        <span>{project.number} / Case study</span>
        <span>{project.year}</span>
      </div>
      <div>
        <p className="font-serif text-[clamp(1.75rem,2.4vw,2.75rem)] leading-[0.95] tracking-[-0.02em]">
          {project.name}
        </p>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.08em] text-[#A3A3A3]">
          {project.stack.slice(0, 3).join(" / ")}
        </p>
      </div>
    </div>
  );
}

export default function Work() {
  const reduce = useReducedMotionSafe();
  const [active, setActive] = useState(null);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const previewRef = useRef(null);

  const place = (x, y) => {
    if (typeof window === "undefined") return { left: 16, top: 16 };
    const width = Math.min(Math.max(window.innerWidth * 0.22, 240), 360);
    const height = width * 0.75;
    return {
      left: Math.min(Math.max(x + 24, 16), window.innerWidth - width - 16),
      top: Math.min(Math.max(y - height / 2, 16), window.innerHeight - height - 16),
    };
  };

  const onMove = (event) => {
    if (event.pointerType === "touch" || active === null) return;
    const el = previewRef.current;
    if (!el) return;
    const { left, top } = place(event.clientX, event.clientY);
    el.style.transform = `translate3d(${left}px, ${top}px, 0)`;
  };

  const onEnter = (event, index) => {
    if (event.pointerType === "touch") return;
    setOrigin({ x: event.clientX, y: event.clientY });
    setActive(index);
  };

  const activeProject = active === null ? null : PROJECTS[active];
  const position = activeProject ? place(origin.x, origin.y) : { left: 0, top: 0 };

  return (
    <div className="wrap section-pad">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
        <h2
          id="work-title"
          className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.02em] text-fg"
        >
          <span className="mono-label mr-4 align-middle text-tone">(01)</span>
          Work
        </h2>
        <p className="mono-label text-tone">Selected projects / 2026</p>
      </div>

      <div
        className="relative border-b border-rule"
        onPointerMove={onMove}
        onPointerLeave={() => setActive(null)}
      >
        {PROJECTS.map((project, index) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            data-cursor="view"
            onPointerEnter={(event) => onEnter(event, index)}
            className="group block border-b border-rule transition-colors duration-500 last:border-b-0 hover:bg-[#0A0A0A] focus-visible:bg-[#0A0A0A]"
          >
            <div className="grid-12 items-baseline gap-y-2 py-8 md:py-10">
              <span className="mono-label col-span-2 text-tone transition-colors duration-500 group-hover:text-[#A3A3A3] group-focus-visible:text-[#A3A3A3] md:col-span-1">
                {project.number}
              </span>

              <div className="col-span-10 md:col-span-7">
                <h3 className="font-serif text-[clamp(2.25rem,4.5vw,4.25rem)] leading-[0.95] tracking-[-0.02em] text-fg transition-colors duration-500 group-hover:text-white group-focus-visible:text-white">
                  {project.name}
                </h3>
                <p className="mt-2 max-w-[56ch] text-[16px] leading-[1.55] text-tone transition-colors duration-500 group-hover:text-[#A3A3A3] group-focus-visible:text-[#A3A3A3] md:text-[17px]">
                  {project.hook}
                </p>
                <div className="mt-6 lg:hidden">
                  <Preview project={project} />
                </div>
              </div>

              <div className="col-span-8 font-mono text-[11px] uppercase leading-[1.6] tracking-[0.08em] text-tone transition-colors duration-500 group-hover:text-[#A3A3A3] group-focus-visible:text-[#A3A3A3] md:col-span-3">
                {project.stack.join(" / ")}
              </div>

              <span className="col-span-4 text-right font-mono text-[11px] tracking-[0.08em] text-tone transition-colors duration-500 group-hover:text-[#A3A3A3] group-focus-visible:text-[#A3A3A3] md:col-span-1">
                {project.year}
              </span>
            </div>
          </Link>
        ))}

        {activeProject && (
          <motion.div
            key={activeProject.slug}
            ref={previewRef}
            aria-hidden="true"
            initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[clamp(240px,22vw,360px)] lg:block"
            style={{
              transform: `translate3d(${position.left}px, ${position.top}px, 0)`,
            }}
          >
            <Preview project={activeProject} />
          </motion.div>
        )}
      </div>

      <div className="mt-16 md:mt-24">
        <h3 className="mono-label text-tone">Also built</h3>
        <ul className="mt-4 border-t border-rule">
          {MORE_PROJECTS.map((project) => (
            <li
              key={project.name}
              className="flex flex-col gap-1 border-b border-rule py-4 md:grid md:grid-cols-12 md:items-baseline md:gap-6"
            >
              <span className="font-serif text-xl leading-none md:col-span-3 md:text-2xl">
                {project.name}
              </span>
              <span className="text-[15px] leading-[1.5] text-tone md:col-span-7">
                {project.line}
              </span>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="open"
                className="mono-label mt-1 text-fg underline decoration-rule underline-offset-4 transition-colors duration-500 hover:decoration-fg md:col-span-2 md:mt-0 md:text-right"
              >
                Live <span aria-hidden="true">↗</span>
                <span className="sr-only">: {project.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
