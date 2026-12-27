const NODES = [
  { x: 14, y: 24, w: 120, h: 76, title: "Question", lines: ["plain English"] },
  {
    x: 170,
    y: 24,
    w: 136,
    h: 76,
    title: "Schema",
    lines: ["tables and columns"],
  },
  {
    x: 342,
    y: 24,
    w: 184,
    h: 76,
    title: "LangGraph agent",
    lines: ["guard → generate", "→ fix → summarize"],
    invert: true,
  },
  {
    x: 562,
    y: 24,
    w: 160,
    h: 76,
    title: "Validate",
    lines: ["sqlglot checks", "single SELECT"],
    invert: true,
  },
  {
    x: 758,
    y: 24,
    w: 168,
    h: 76,
    title: "Run SQL",
    lines: ["read-only role", "5 second timeout"],
  },
  {
    x: 758,
    y: 180,
    w: 168,
    h: 78,
    title: "Explain",
    lines: ["SQL, rows and", "a short answer"],
  },
  {
    x: 14,
    y: 188,
    w: 290,
    h: 66,
    title: "LLM fallback",
    lines: ["Gemini → Groq → OpenRouter"],
  },
];

function DiagramNode({ node }) {
  const { x, y, w, h, title, lines, invert } = node;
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
        rx={2}
        fill={invert ? "#0A0A0A" : "#FFFFFF"}
        stroke={invert ? "#0A0A0A" : "#262626"}
        strokeWidth={invert ? 1.6 : 1.2}
      />
      <text
        x={x + w / 2}
        y={y + titleDy}
        textAnchor="middle"
        className="font-mono"
        fontSize="13.5"
        fontWeight="500"
        fill={invert ? "#FFFFFF" : "#0A0A0A"}
      >
        {title}
      </text>
      {lines.map((line, index) => (
        <text
          key={line}
          x={x + w / 2}
          y={y + firstLineDy + index * 14}
          textAnchor="middle"
          className="font-mono"
          fontSize="11"
          fill={invert ? "#A3A3A3" : "#525252"}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export default function ArchitectureDiagram() {
  return (
    <div className="mt-6">
      <p className="mono-label mb-2 text-tone md:hidden">
        Scroll sideways to see the full diagram →
      </p>
      <div
        tabIndex={0}
        role="region"
        aria-label="Architecture diagram. Scroll sideways on small screens."
        className="overflow-x-auto border border-rule bg-white p-4 md:p-6"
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
            A question and the database schema go to the LangGraph agent. The
            agent writes SQL, then sqlglot validates it. The read-only database
            role runs the SQL with a 5 second timeout, and the result is
            explained. On a SQL error the agent fixes the SQL and retries up to
            2 times. If a provider fails, the agent falls back across Gemini,
            Groq and OpenRouter.
          </desc>

          <defs>
            <marker
              id="arrow-grey"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#737373" />
            </marker>
            <marker
              id="arrow-black"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#0A0A0A" />
            </marker>
          </defs>

          <g
            fill="none"
            stroke="#737373"
            strokeWidth="1.4"
            markerEnd="url(#arrow-grey)"
          >
            <path d="M 134 62 H 166" />
            <path d="M 306 62 H 338" />
            <path d="M 526 62 H 558" />
            <path d="M 722 62 H 754" />
            <path d="M 842 100 V 176" />
          </g>

          <path
            d="M 642 100 V 290 H 434 V 104"
            fill="none"
            stroke="#0A0A0A"
            strokeWidth="1.4"
            strokeDasharray="5 4"
            markerEnd="url(#arrow-black)"
          />
          <text
            x="538"
            y="318"
            textAnchor="middle"
            className="font-mono"
            fontSize="11"
            fill="#0A0A0A"
          >
            On SQL error: fix and retry (up to 2 times)
          </text>

          <path
            d="M 304 221 H 360 V 104"
            fill="none"
            stroke="#737373"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            markerEnd="url(#arrow-grey)"
          />

          {NODES.map((node) => (
            <DiagramNode key={node.title} node={node} />
          ))}
        </svg>
        </div>
      </div>
    </div>
  );
}
