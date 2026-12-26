import { EVAL_BUCKETS } from "../data/projects";

const WIDTH = 920;
const BAR_X = 200;
const BAR_MAX = 560;
const ROW_H = 64;
const TOP = 36;
const BAR_H = 6;
const TICKS = [0, 25, 50, 75, 100];

export default function EvalChart() {
  const height = TOP + EVAL_BUCKETS.length * ROW_H + 52;

  return (
    <figure className="mt-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="mono-label flex flex-wrap items-center gap-x-6 gap-y-2 text-tone">
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-[6px] w-8 bg-[#A3A3A3]"
            />
            v1 prompt (65.0%)
          </span>
          <span className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-[6px] w-8 bg-[#0A0A0A]"
            />
            v2 prompt (77.5%)
          </span>
        </div>
        <span className="mono-label text-tone">
          40 questions / accuracy by bucket
        </span>
      </div>
      <p className="mono-label mt-2 text-tone md:hidden">
        Scroll sideways to see every bucket →
      </p>

      <div
        tabIndex={0}
        role="region"
        aria-label="Eval chart. Scroll sideways on small screens."
        className="mt-4 overflow-x-auto border border-rule bg-white p-4 md:p-6"
      >
        <div className="min-w-[760px]">
          <svg
            viewBox={`0 0 ${WIDTH} ${height}`}
            className="h-auto w-full"
            role="img"
            aria-labelledby="eval-chart-title eval-chart-desc"
          >
            <title id="eval-chart-title">
              Execution accuracy by question bucket for prompt v1 and prompt v2
            </title>
            <desc id="eval-chart-desc">
              Two thin bars per bucket. Simple filter: v1 7 of 8, v2 8 of 8.
              Aggregation: v1 4 of 8, v2 5 of 8. Single join: v1 5 of 8, v2 6 of
              8. Multi join: v1 4 of 8, v2 6 of 8. Date logic: v1 2 of 4, v2 2
              of 4. Unanswerable: v1 4 of 4, v2 4 of 4.
            </desc>

            {TICKS.map((tick) => {
              const x = BAR_X + (tick / 100) * BAR_MAX;
              return (
                <g key={tick}>
                  <line
                    x1={x}
                    y1={TOP - 14}
                    x2={x}
                    y2={TOP + EVAL_BUCKETS.length * ROW_H - 12}
                    stroke="#E5E5E5"
                    strokeWidth="1"
                  />
                  <text
                    x={x}
                    y={height - 12}
                    textAnchor="middle"
                    className="font-mono"
                    fontSize="10"
                    fill="#525252"
                  >
                    {tick}%
                  </text>
                </g>
              );
            })}

            {EVAL_BUCKETS.map((bucket, index) => {
              const y = TOP + index * ROW_H;
              const v1 = bucket.v1[0] / bucket.v1[1];
              const v2 = bucket.v2[0] / bucket.v2[1];
              return (
                <g key={bucket.label}>
                  <line
                    x1={0}
                    y1={y + ROW_H - 10}
                    x2={WIDTH}
                    y2={y + ROW_H - 10}
                    stroke="#E5E5E5"
                    strokeWidth="1"
                  />
                  <text
                    x={0}
                    y={y + 20}
                    className="font-mono"
                    fontSize="11"
                    letterSpacing="0.08em"
                    fill="#0A0A0A"
                  >
                    {bucket.label.toUpperCase()}
                  </text>

                  <rect
                    x={BAR_X}
                    y={y + 2}
                    width={Math.max(v1 * BAR_MAX, 2)}
                    height={BAR_H}
                    fill="#A3A3A3"
                  />
                  <text
                    x={BAR_X + v1 * BAR_MAX + 8}
                    y={y + 9}
                    className="font-mono"
                    fontSize="10"
                    fill="#525252"
                  >
                    {bucket.v1[0]}/{bucket.v1[1]}
                  </text>

                  <rect
                    x={BAR_X}
                    y={y + 16}
                    width={Math.max(v2 * BAR_MAX, 2)}
                    height={BAR_H}
                    fill="#0A0A0A"
                  />
                  <text
                    x={BAR_X + v2 * BAR_MAX + 8}
                    y={y + 23}
                    className="font-mono"
                    fontSize="10"
                    fill="#0A0A0A"
                  >
                    {bucket.v2[0]}/{bucket.v2[1]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="sr-only">
        <table>
          <caption>
            Execution accuracy by bucket for prompt v1 and prompt v2 on 40
            questions
          </caption>
          <thead>
            <tr>
              <th scope="col">Bucket</th>
              <th scope="col">Prompt v1</th>
              <th scope="col">Prompt v2</th>
            </tr>
          </thead>
          <tbody>
            {EVAL_BUCKETS.map((bucket) => (
              <tr key={bucket.label}>
                <th scope="row">{bucket.label}</th>
                <td>
                  {bucket.v1[0]} of {bucket.v1[1]}
                </td>
                <td>
                  {bucket.v2[0]} of {bucket.v2[1]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
