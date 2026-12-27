"use client";
import Image from "next/image";
import Link from "next/link";
import { MaskLines, Reveal } from "./Reveal";
import TryDemo from "./TryDemo";
import EvalChart from "./EvalChart";
import ArchitectureDiagram from "./ArchitectureDiagram";

const SECTION_TITLE =
  "font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[0.95] tracking-[-0.02em]";

function DetailLink({ href, children, cursor }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor={cursor || "link"}
      className="text-link"
    >
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default function CaseStudy({ project, next }) {
  const isTextToSql = project.slug === "text-to-sql";

  return (
    <article>
      <header
        data-theme="dark"
        className="bg-[#0A0A0A] text-white"
      >
        <div className="wrap pb-[clamp(3rem,6vw,5rem)] pt-[calc(3.5rem+clamp(2.5rem,6vw,5rem))]">
          <p className="mono-label text-[#A3A3A3]">
            <Link
              href="/#work"
              data-cursor="link"
              className="underline decoration-[#262626] underline-offset-4 transition-colors duration-500 hover:decoration-white"
            >
              Work
            </Link>{" "}
            / {project.number}
          </p>

          <h1 className="mt-6 max-w-[15ch] font-serif text-[clamp(3rem,9vw,8.5rem)] leading-[0.9] tracking-[-0.03em]">
            <MaskLines lines={[project.name]} />
          </h1>

          <p className="mt-6 max-w-[54ch] text-[17px] leading-[1.6] text-[#A3A3A3] md:text-[18px]">
            {project.hook}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#262626] pt-4">
            <span className="mono-label text-[#A3A3A3]">{project.year}</span>
            <span className="mono-label text-white">{project.status}</span>
            <span className="mono-label text-[#A3A3A3]">
              {project.tags.join(" / ")}
            </span>
            <span className="ml-auto flex flex-wrap gap-x-6 gap-y-3">
              {project.live && (
                <DetailLink href={project.live} cursor="open">
                  {project.liveLabel || "Live demo"}
                </DetailLink>
              )}
              {project.repo && <DetailLink href={project.repo}>GitHub</DetailLink>}
            </span>
          </div>
        </div>
      </header>

      <div data-theme="light" className="bg-white text-[#0A0A0A]">
        <div className="wrap section-pad">
          {project.image && (
            <figure>
              <div className="relative aspect-[16/10] overflow-hidden border border-[#E5E5E5] bg-[#141414]">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(min-width: 1200px) 1200px, 100vw"
                  className="object-cover object-top grayscale contrast-125"
                />
              </div>
              <figcaption className="mono-label mt-3 text-[#525252]">
                Demo interface. The database holds synthetic data.
              </figcaption>
            </figure>
          )}

          {project.placeholder && (
            <figure>
              <div className="flex min-h-[280px] flex-col items-center justify-center gap-3 border border-dashed border-[#737373] bg-white p-6 py-12 text-center md:min-h-[340px]">
                <span className="mono-label border border-[#0A0A0A] px-2 py-1 text-[#0A0A0A]">
                  Screenshot needed
                </span>
                <p className="max-w-[44ch] text-[15px] leading-[1.6] text-[#525252]">
                  {project.placeholder.what}
                </p>
                <p className="font-mono text-[11px] text-[#525252]">
                  {project.placeholder.file}
                </p>
              </div>
              <figcaption className="mono-label mt-3 text-[#525252]">
                Placeholder for a missing screenshot
              </figcaption>
            </figure>
          )}

          <section
            aria-labelledby="overview-title"
            className="mt-16 grid-12 gap-y-6 md:mt-20"
          >
            <h2
              id="overview-title"
              className={`col-span-12 md:col-span-4 ${SECTION_TITLE}`}
            >
              Overview
            </h2>
            <ul className="col-span-12 md:col-span-8">
              {project.overview.map((item) => (
                <li
                  key={item}
                  className="max-w-[62ch] border-b border-[#E5E5E5] py-4 text-[17px] leading-[1.6] first:pt-0 last:border-b-0 md:text-[18px]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>

          {project.install && (
            <div
              data-theme="dark"
              className="mt-12 border border-[#262626] bg-[#0A0A0A] p-4 text-white md:p-6"
            >
              <p className="mono-label text-[#A3A3A3]">Run it</p>
              <pre className="num mt-2 overflow-x-auto font-mono text-[13px] leading-[1.6] text-[#E5E5E5]">
                <span className="text-[#737373]">$ </span>
                {project.install}
              </pre>
            </div>
          )}

          {project.tryDemo && (
            <section aria-labelledby="try-title" className="mt-16 md:mt-20">
              <h2 id="try-title" className={SECTION_TITLE}>
                Try it
              </h2>
              <p className="mt-3 max-w-[60ch] text-[17px] leading-[1.6] text-[#525252]">
                The demo runs on Vercel, with the FastAPI backend on Render.
                Free tiers sleep, so the first request can be slow.
              </p>
              <TryDemo src={project.tryDemo} />
            </section>
          )}

          {isTextToSql && (
            <>
              <section
                aria-labelledby="architecture-title"
                className="mt-16 border-t border-rule pt-8 md:mt-20"
              >
                <h2 id="architecture-title" className={SECTION_TITLE}>
                  Architecture
                </h2>
                <p className="mt-3 max-w-[62ch] text-[17px] leading-[1.6] text-tone">
                  The agent reads the schema, writes and validates SQL, runs it
                  with a read-only role and explains the result. On an error it
                  retries. If a provider fails, the router falls back to the
                  next one.
                </p>
                <ArchitectureDiagram />
              </section>

              <section
                aria-labelledby="eval-results-title"
                className="mt-16 md:mt-20"
              >
                <h2 id="eval-results-title" className={SECTION_TITLE}>
                  Eval results
                </h2>
                <p className="mt-3 max-w-[64ch] text-[17px] leading-[1.6] text-[#525252]">
                  One run per prompt version on the same 40 questions. Prompt v1
                  scored 26 of 40 (65.0%). Prompt v2 scored 31 of 40 (77.5%).
                  Valid SQL stayed at 100% for both runs.
                </p>
                <EvalChart />
              </section>

              <section aria-labelledby="decisions-title" className="mt-16 md:mt-20">
                <h2 id="decisions-title" className={SECTION_TITLE}>
                  Decisions
                </h2>
                <ol className="mt-8 border-t border-rule">
                  {project.decisions.map((decision, index) => (
                    <li
                      key={decision.title}
                      className="grid-12 gap-y-2 border-b border-rule py-6"
                    >
                      <span className="mono-label col-span-12 text-tone md:col-span-1">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="col-span-12 font-serif text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.05] md:col-span-4">
                        {decision.title}
                      </h3>
                      <p className="col-span-12 max-w-[58ch] text-[17px] leading-[1.6] text-tone md:col-span-7">
                        {decision.body}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>

              <section
                aria-labelledby="improve-title"
                className="mt-16 border-t border-rule pt-8 md:mt-20"
              >
                <h2 id="improve-title" className={SECTION_TITLE}>
                  What I&apos;d improve next
                </h2>
                <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.6] md:text-[18px]">
                  {project.improve}
                </p>
              </section>
            </>
          )}

          {project.broke && (
            <section
              aria-labelledby="broke-title"
              className="mt-16 border-t border-rule pt-8 md:mt-20"
            >
              <h2 id="broke-title" className={SECTION_TITLE}>
                What broke and how I fixed it
              </h2>
              <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.6] md:text-[18px]">
                {project.broke}
              </p>
            </section>
          )}

          <Reveal>
            <nav
              aria-label="Next project"
              className="mt-20 border-t border-[#0A0A0A] pt-6 md:mt-28"
            >
              <Link
                href={`/work/${next.slug}`}
                data-cursor="link"
                className="group flex w-full flex-wrap items-baseline justify-between gap-4"
              >
                <span className="mono-label text-tone">
                  Next / {next.number}
                </span>
                <span className="font-serif text-[clamp(2rem,5vw,4rem)] leading-[0.95] tracking-[-0.02em] transition-colors duration-500 group-hover:text-tone">
                  {next.name} <span aria-hidden="true">→</span>
                </span>
              </Link>
            </nav>
          </Reveal>
        </div>
      </div>
    </article>
  );
}
