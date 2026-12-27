const categories = [
  {
    title: "AI / LLM",
    items: [
      "LangGraph", "LangChain", "RAG", "Qdrant", "OpenAI", "Groq", "sqlglot",
      "LLM evals",
    ],
  },
  {
    title: "Backend",
    items: [
      "Python", "FastAPI", "Node.js", "Express", "Fastify", "Prisma",
      "Drizzle ORM", "REST APIs", "Razorpay", "Docker",
    ],
  },
  {
    title: "Frontend and Mobile",
    items: [
      "JavaScript", "TypeScript", "React", "React Native", "Expo",
      "Tailwind CSS",
    ],
  },
  {
    title: "Data and Cloud",
    items: [
      "PostgreSQL", "MongoDB", "Redis", "SQL", "AWS\u00a0S3", "GitHub Actions",
      "Vercel", "Render", "Git",
    ],
  },
];

export default function Techstack() {
  return (
    <div className="wrap section-pad">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-6">
        <h2
          id="stack-title"
          className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.02em] text-fg"
        >
          <span className="mono-label mr-4 align-middle text-tone">(03)</span>
          Stack
        </h2>
        <p className="mono-label text-tone">Skills from the projects and resume</p>
      </div>

      <div className="mt-10 border-t border-rule md:mt-12">
        {categories.map((category) => (
          <div
            key={category.title}
            className="grid-12 gap-y-3 border-b border-rule py-7"
          >
            <h3 className="mono-label col-span-12 text-tone md:col-span-3">
              {category.title}
            </h3>
            <p className="col-span-12 font-mono text-[12px] uppercase leading-[2] tracking-[0.08em] text-fg md:col-span-9">
              {category.items.join("  /  ")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
