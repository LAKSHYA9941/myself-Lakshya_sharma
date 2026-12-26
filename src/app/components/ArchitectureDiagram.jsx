const NODES = [
  { x: 14, y: 24, w: 120, h: 76, title: "Question", lines: ["plain English"] },
  { x: 170, y: 24, w: 136, h: 76, title: "Schema", lines: ["tables, columns, keys"] },
  { x: 342, y: 24, w: 184, h: 76, title: "LangGraph agent", lines: ["guard → generate", "→ fix → summarize"], accent: true },
  { x: 562, y: 24, w: 160, h: 76, title: "Validate", lines: ["sqlglot checks", "single SELECT"], accent: true },
  { x: 758, y: 24, w: 168, h: 76, title: "Run SQL", lines: ["read-only role", "5 second timeout"] },
  { x: 758, y: 180, w: 168, h: 78, title: "Explain", lines: ["SQL, rows and", "a short answer"] },
  { x: 14, y: 188, w: 290, h: 66, title: "LLM fallback", lines: ["Gemini → Groq → OpenRouter"] },
];

function DiagramNode({ node }) {
  const { x, y, w, h, title, lines, accent } = node;
  const multi = lines.length > 1;
  const short = h < 70;
  const titleDy = multi ? 25 : short ? 26 : 31;
  const firstLineDy = multi ? 43 : short ? 46 : 52;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill={accent ? "rgba(57,255,20,0.06)" : "rgba(255,255,255,0.04)"}
        stroke={accent ? "#39FF14" : "rgba(255,255,255,0.18)"}
        strokeWidth={accent ? 1.6 : 1.2}
      />
      <text
        x={x + w / 2}
        y={y + titleDy}
        textAnchor="middle"
        fontSize="14"
        fontWeight="600"
        fill="#F5F5F7"
      >
        {title}
      </text>
      {lines.map((line, i) => (
        <text
          key={line}
          x={x + w / 2}
          y={y + firstLineDy + i * 14}
          textAnchor="middle"
          fontSize="11.5"
          fill="#A1A1A6"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export default function ArchitectureDiagram() {
  return (
    <div
      className="mt-4 overflow-x-auto rounded-xl border border-glass-border bg-white/[0.02] p-3 md:p-4"
      tabIndex={0}
      role="region"
      aria-label="Architecture diagram. Scroll sideways on small screens."
    >
      <div className="min-w-[780px]">
        <svg
          viewBox="0 0 940 350"
          className="h-auto w-full"
          role="img"
          aria-labelledby="arch-title arch-desc"
        >
          <title id="arch-title">Text-to-SQL Agent architecture</title>
          <desc id="arch-desc">
            A question and the database schema go to the LangGraph agent. The agent
            writes SQL, then sqlglot validates it. The read-only database role runs
            the SQL with a 5 second timeout, and the result is explained. On a SQL
            error the agent fixes the SQL and retries up to 2 times. If a provider
            fails, the agent falls back across Gemini, Groq and OpenRouter.
          </desc>

          <defs>
            <marker
              id="arrow-muted"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#A1A1A6" />
            </marker>
            <marker
              id="arrow-accent"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#39FF14" />
            </marker>
          </defs>

          {/* Main flow: question -> schema -> agent -> validate -> run -> explain */}
          <g
            fill="none"
            stroke="#A1A1A6"
            strokeWidth="1.5"
            markerEnd="url(#arrow-muted)"
          >
            <path d="M 134 62 H 166" />
            <path d="M 306 62 H 338" />
            <path d="M 526 62 H 558" />
            <path d="M 722 62 H 754" />
            <path d="M 842 100 V 176" />
          </g>

          {/* Retry loop: SQL error -> fix and retry (max 2) -> agent */}
          <path
            d="M 642 100 V 290 H 434 V 104"
            fill="none"
            stroke="#39FF14"
            strokeWidth="1.5"
            strokeDasharray="5 4"
            markerEnd="url(#arrow-accent)"
          />
          <text
            x="538"
            y="318"
            textAnchor="middle"
            fontSize="12"
            fill="#A1A1A6"
          >
            On SQL error: fix and retry (up to 2 times)
          </text>

          {/* 3-provider fallback */}
          <path
            d="M 304 221 H 360 V 104"
            fill="none"
            stroke="#A1A1A6"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            markerEnd="url(#arrow-muted)"
          />

          {NODES.map((node) => (
            <DiagramNode key={node.title} node={node} />
          ))}
        </svg>
      </div>
    </div>
  );
}
