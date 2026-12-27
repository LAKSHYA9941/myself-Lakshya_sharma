"use client";
import { useEffect, useState } from "react";
import useReducedMotionSafe from "./useReducedMotionSafe";

const EXAMPLES = [
  {
    question: "How many orders were placed last week?",
    sql: "SELECT COUNT(*)\nFROM orders\nWHERE created_at >= now() - interval '7 days';",
    rows: "1 row",
  },
  {
    question: "Top 5 products by revenue this month",
    sql: "SELECT p.name, SUM(oi.quantity * oi.unit_price) AS revenue\nFROM order_items oi\nJOIN products p ON p.id = oi.product_id\nJOIN orders o ON o.id = oi.order_id\nWHERE o.created_at >= date_trunc('month', now())\nGROUP BY p.name ORDER BY revenue DESC LIMIT 5;",
    rows: "5 rows",
  },
  {
    question: "Which customers have not ordered in 90 days?",
    sql: "SELECT c.email\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\n  AND o.created_at >= now() - interval '90 days'\nWHERE o.id IS NULL\nLIMIT 20;",
    rows: "20 rows",
  },
];

const fullText = (example) =>
  `> ${example.question}\n\n${example.sql}\n\n${example.rows}`;

export default function HeroTerminal() {
  const reduce = useReducedMotionSafe();
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(() => fullText(EXAMPLES[0]).length);
  const full = fullText(EXAMPLES[index]);

  useEffect(() => {
    if (reduce) return undefined;

    if (count < full.length) {
      const timer = setTimeout(() => setCount((value) => value + 1), 12);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setIndex((value) => (value + 1) % EXAMPLES.length);
      setCount(0);
    }, index === 0 ? 3200 : 2800);

    return () => clearTimeout(timer);
  }, [count, full.length, index, reduce]);

  return (
    <figure className="border border-[#262626] bg-[#141414]">
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#262626] px-4 py-2.5 md:px-6">
        <span className="mono-label text-[#A3A3A3]">text_to_sql</span>
        <span className="mono-label text-[#A3A3A3]">Illustrative example</span>
      </figcaption>

      <div
        aria-hidden="true"
        className="num min-h-[300px] p-4 md:min-h-[264px] md:p-6"
      >
        {reduce ? (
          <div className="space-y-5">
            {EXAMPLES.map((example) => (
              <pre
                key={example.question}
                className="whitespace-pre-wrap break-words font-mono text-[12px] leading-[1.75] text-[#E5E5E5] md:text-[13px]"
              >
                {fullText(example)}
              </pre>
            ))}
          </div>
        ) : (
          <pre className="whitespace-pre-wrap break-words font-mono text-[12px] leading-[1.75] text-[#E5E5E5] md:text-[13px]">
            {full.slice(0, count)}
            <span className="text-[#A3A3A3]">▌</span>
          </pre>
        )}
      </div>

      <div className="sr-only">
        <p>Illustrative examples of questions and SQL output:</p>
        <ul>
          {EXAMPLES.map((example) => (
            <li key={example.question}>
              {example.question}. SQL: {example.sql.replace(/\n/g, " ")}. Result:{" "}
              {example.rows}.
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}
