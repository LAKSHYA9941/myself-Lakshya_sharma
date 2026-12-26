"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import ArchitectureDiagram from "../components/ArchitectureDiagram";
import TryDemo from "../components/TryDemo";

const FLAGSHIP = [
  {
    id: "text-to-sql",
    name: "Text-to-SQL Agent",
    status: "Live demo",
    badge: "live",
    kicker: "AI agent",
    hook: "Ask a PostgreSQL database a question in plain English and see the SQL, the rows and a short explanation.",
    bullets: [
      "A LangGraph agent reads the schema, writes SQL, validates it with sqlglot, runs it, retries on errors and explains the result.",
      "Guardrails: a read-only Postgres role, a 5-second timeout, sqlglot checks and fallback across 3 LLM providers.",
      "Evaluation and CI: 77.5% execution accuracy on a 40-question eval set with the v2 prompt (65.0% with v1), 100% valid SQL, and GitHub Actions CI with lint, Postgres tests, an eval check and auto-deploy on merge.",
    ],
    tags: ["LangGraph", "FastAPI", "PostgreSQL", "sqlglot", "GitHub Actions"],
    live: "https://text-to-sql-agent-five.vercel.app",
    repo: "https://github.com/LAKSHYA9941/text_to_SQL-agent",
    image: {
      src: "/projects/text-to-sql-demo.webp",
      alt: "Text-to-SQL Analyst Agent demo page with a question input, example questions and a database schema panel.",
    },
  },
  {
    id: "agent-olley",
    name: "Agent Olley",
    status: "Live demo",
    badge: "live",
    kicker: "RAG assistant",
    hook: "A RAG assistant that answers questions from your own documents.",
    bullets: [
      "Express API with 16 endpoints for auth, OAuth, voice and admin.",
      "Ingestion takes up to 500 files per request, splits them into 400-character chunks and stores the vectors in Qdrant.",
      "Query path sends the top 4 chunks to gpt-4.1-mini and logs per-query latency to MongoDB. Runs in Docker.",
    ],
    tags: ["LangChain", "Qdrant", "OpenAI", "Node.js", "MongoDB", "React", "Docker"],
    live: "https://chaicode-chatbox-frontend.vercel.app",
    repo: null,
    placeholder: {
      file: "agent-olley.webp",
      what: "Screenshot of the Agent Olley chat UI: a question, the answer and the source chunks. The live site still shows the old name, so capture it after the rename.",
    },
  },
  {
    id: "at-facility",
    name: "At Facility",
    status: "Backend live, app via EAS build",
    badge: "",
    kicker: "Outstation cab app",
    hook: "An outstation cab booking app for India, built as three apps on one backend.",
    bullets: [
      "3 apps (customer, driver and admin) with 31 screens, 57 API endpoints and 14 Prisma models.",
      "Redis stores live driver location and handles rate limiting. S3 presigned uploads handle KYC documents.",
      "Razorpay handles payments. The backend is live on Render and the app installs through EAS builds.",
    ],
    tags: ["React Native", "Expo", "Fastify", "PostgreSQL", "Prisma", "Redis", "S3", "Razorpay"],
    live: null,
    repo: "https://github.com/LAKSHYA9941/AT_Facility",
    broke:
      "Render uses a health route to check if the service is alive, and the backend did not have one. I added GET /health, which returns status ok and a timestamp (commit 76f4f52).",
    placeholder: {
      file: "at-facility.webp",
      what: "Screenshot of the At Facility customer app, for example the booking screen. A driver or admin screen is a bonus.",
    },
  },
  {
    id: "git-review",
    name: "git-review",
    status: "On npm",
    badge: "",
    kicker: "CLI tool",
    hook: "A CLI that turns a staged git diff into a Conventional Commit message or a streamed code review.",
    bullets: [
      "gitreview commit writes a Conventional Commit message from staged changes. With --apply it runs git commit only after you type y.",
      "gitreview review streams a Groq code review for staged changes or for a branch against a base branch.",
      "Lockfiles, .env files and key files are skipped at any depth. Built with TypeScript and Groq.",
    ],
    tags: ["TypeScript", "Node.js", "Groq", "CLI"],
    install: "npx @ls_1128/git-review commit",
    live: "https://www.npmjs.com/package/@ls_1128/git-review",
    liveLabel: "View on npm",
    repo: "https://github.com/LAKSHYA9941/cli_agent",
    placeholder: {
      file: "git-review.webp",
      what: "Terminal screenshot of gitreview commit or gitreview review, showing the generated message or the streamed review.",
    },
  },
];

const MORE = [
  {
    name: "PersonaAI",
    line: "Multi-persona AI chat with PostgreSQL and Drizzle ORM, deployed on Render.",
    live: "https://personaai-1tda.onrender.com",
  },
  {
    name: "Note-Maker",
    line: "MERN notes app with JWT auth, pin, search and filter.",
    live: "https://mern-notemaker.onrender.com",
  },
  {
    name: "ThumbnailAI",
    line: "Turns a plain-English idea into a YouTube thumbnail with OpenRouter and Gemini.",
    live: "https://thumnail-ai.vercel.app",
  },
  {
    name: "Tokenizer",
    line: "Tokenizer with a vocabulary builder and an embedding visualizer, built as a tokenization assignment.",
    live: "https://tokanization.netlify.app",
  },
];

function Bullets({ items }) {
  return (
    <ul className="space-y-3 text-sm leading-relaxed text-primary md:text-base">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Tags({ items }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((tag) => (
        <span key={tag} className="tech-pill">
          {tag}
        </span>
      ))}
    </div>
  );
}

function ProjectLinks({ project }) {
  return (
    <>
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          <FiExternalLink size={16} aria-hidden="true" />
          {project.liveLabel || "Live demo"}
        </a>
      )}
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
        >
          <FiGithub size={16} aria-hidden="true" />
          GitHub
        </a>
      )}
    </>
  );
}

function Media({ project }) {
  if (project.image) {
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-glass-border bg-black/40">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes="(min-width: 1024px) 520px, 100vw"
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-glass-border bg-white/[0.02] p-5 text-center">
      <span className="status-badge wip">Screenshot needed</span>
      <p className="max-w-[340px] text-sm leading-snug text-muted">
        {project.placeholder.what}
      </p>
      <p className="font-mono text-[11px] text-muted">
        public/projects/{project.placeholder.file}
      </p>
    </div>
  );
}

function ProjectHeader({ project }) {
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className={`status-badge ${project.badge}`}>
          <span className="pulse-dot" aria-hidden="true" />
          {project.status}
        </span>
        <span className="font-mono text-xs font-medium uppercase tracking-wider text-muted">
          {project.kicker}
        </span>
      </div>
      <h3
        id={`${project.id}-title`}
        className="text-2xl font-bold tracking-tight text-highlight md:text-3xl"
      >
        {project.name}
      </h3>
      <p className="mt-3 text-base leading-relaxed text-primary md:text-lg">
        {project.hook}
      </p>
    </>
  );
}

function EvalTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-glass-border">
      <table className="w-full text-left text-sm">
        <caption className="border-b border-glass-border bg-white/[0.03] px-3 py-3 text-left font-mono text-xs uppercase tracking-[0.12em] text-muted sm:px-4">
          Eval results: 40 questions
        </caption>
        <thead>
          <tr className="border-b border-glass-border text-xs text-muted">
            <th scope="col" className="px-3 py-2 font-medium sm:px-4">
              Prompt
            </th>
            <th scope="col" className="px-3 py-2 font-medium sm:px-4">
              Execution accuracy
            </th>
            <th scope="col" className="px-3 py-2 font-medium sm:px-4">
              Valid SQL
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row" className="px-3 py-2.5 font-medium text-primary sm:px-4">
              v1 prompt
            </th>
            <td className="px-3 py-2.5 font-mono text-primary sm:px-4">
              65.0%
            </td>
            <td className="px-3 py-2.5 font-mono text-primary sm:px-4">
              100%
            </td>
          </tr>
          <tr className="border-t border-glass-border bg-accent-subtle">
            <th scope="row" className="px-3 py-2.5 font-medium text-primary sm:px-4">
              v2 prompt
            </th>
            <td className="px-3 py-2.5 font-mono font-semibold text-accent sm:px-4">
              77.5%
            </td>
            <td className="px-3 py-2.5 font-mono text-primary sm:px-4">
              100%
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function TextToSqlCard({ project, reduceMotion }) {
  return (
    <motion.article
      id={project.id}
      aria-labelledby={`${project.id}-title`}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="project-fill-target glass-card relative overflow-hidden border-accent/30 p-6 md:p-10"
    >
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="min-w-0">
          <ProjectHeader project={project} />
          <div className="mt-6">
            <Bullets items={project.bullets} />
          </div>
          <div className="mt-6">
            <Tags items={project.tags} />
          </div>
          <div className="mt-6">
            <ProjectLinks project={project} />
          </div>
        </div>
        <div className="min-w-0">
          <Media project={project} />
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <EvalTable />
        <div className="rounded-xl border border-glass-border bg-white/[0.02] p-5">
          <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
            What I&apos;d improve next
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-primary">
            Date logic and aggregation questions are still the weakest areas:
            2 of 4 date questions and 5 of 8 aggregation questions passed in the
            v2 run.
          </p>
        </div>
      </div>

      <TryDemo src={project.live} />

      <div className="mt-10">
        <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
          Architecture
        </h4>
        <p className="mt-2 max-w-[700px] text-sm leading-relaxed text-muted">
          The agent reads the schema, writes and validates SQL, runs it with a
          read-only role and explains the result. On an error it retries. If a
          provider fails, it falls back to the next one.
        </p>
        <ArchitectureDiagram />
      </div>
    </motion.article>
  );
}

function FlagshipCard({ project, index, reduceMotion }) {
  return (
    <motion.article
      id={project.id}
      aria-labelledby={`${project.id}-title`}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.4,
        delay: reduceMotion ? 0 : index * 0.05,
        ease: "easeOut",
      }}
      className="project-fill-target glass-card relative overflow-hidden p-6 md:p-10"
    >
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="min-w-0">
          <ProjectHeader project={project} />
          <div className="mt-6">
            <Bullets items={project.bullets} />
          </div>

          {project.install && (
            <p className="mt-5 overflow-x-auto rounded-lg border border-glass-border bg-black/40 px-3 py-2 font-mono text-xs text-primary">
              <span className="text-muted">$ </span>
              {project.install}
            </p>
          )}

          <div className="mt-6">
            <Tags items={project.tags} />
          </div>
          <div className="mt-6">
            <ProjectLinks project={project} />
          </div>

          {project.broke && (
            <div className="mt-6 rounded-xl border border-glass-border bg-white/[0.02] p-4">
              <h4 className="font-mono text-xs uppercase tracking-[0.12em] text-accent">
                What broke and how I fixed it
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-primary">
                {project.broke}
              </p>
            </div>
          )}
        </div>

        <div className="min-w-0">
          <Media project={project} />
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const reduceMotion = useReducedMotion();
  const [centerpiece, ...rest] = FLAGSHIP;

  return (
    <div className="w-full max-w-[1200px] mx-auto px-6">
      <p className="section-label">{"// 02 Projects"}</p>
      <h2 className="section-title">Projects</h2>
      <p className="mt-3 mb-8 max-w-[680px] text-base leading-relaxed text-muted md:mb-10">
        Four projects I built: an agent with evals, a RAG assistant, a live cab
        booking backend and a CLI on npm.
      </p>

      <TextToSqlCard project={centerpiece} reduceMotion={reduceMotion} />

      <div className="mt-6 space-y-6 md:mt-8 md:space-y-8">
        {rest.map((project, index) => (
          <FlagshipCard
            key={project.id}
            project={project}
            index={index + 1}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>

      <div className="mt-14 md:mt-20">
        <h3 className="text-xl font-bold tracking-tight text-highlight md:text-2xl">
          More projects
        </h3>
        <ul className="glass-card divide-y divide-glass-border overflow-hidden mt-5">
          {MORE.map((project) => (
            <li
              key={project.name}
              className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <p className="text-sm leading-relaxed text-primary md:text-base">
                <span className="font-semibold text-highlight">{project.name}.</span>{" "}
                {project.line}
              </p>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary underline decoration-glass-border underline-offset-4 transition-colors hover:text-accent"
              >
                Live
                <FiExternalLink size={13} aria-hidden="true" />
                <span className="sr-only">: {project.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
