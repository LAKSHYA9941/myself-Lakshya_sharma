"use client";
import { useEffect, useMemo, useState } from "react";
import { Reveal } from "./Reveal";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const LEVELS = [
  "border-[#262626] bg-[#141414]",
  "border-[#262626] bg-[#262626]",
  "border-[#525252] bg-[#525252]",
  "border-[#737373] bg-[#737373]",
  "border-[#E5E5E5] bg-[#E5E5E5]",
];

function levelClass(day) {
  if (!day || !day.count) return LEVELS[0];
  return LEVELS[Math.min(Math.max(day.level, 0), 4)];
}

export default function GithubContributions({ username = "LAKSHYA9941" }) {
  const [data, setData] = useState(null);
  const [selectedYear, setSelectedYear] = useState("last");
  const [availableYears, setAvailableYears] = useState(["last"]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let mounted = true;

    async function fetchContributions() {
      setLoading(true);
      setError(false);
      try {
        const url =
          selectedYear === "last"
            ? `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
            : `https://github-contributions-api.jogruber.de/v4/${username}?y=${selectedYear}`;
        const response = await fetch(url);
        if (!response.ok) throw new Error("Contributions request failed");
        const json = await response.json();
        if (!mounted) return;

        setData(json);
        if (json.total) {
          const years = Object.keys(json.total)
            .filter((key) => key !== "lastYear" && Number(key) >= 2024)
            .sort((a, b) => Number(b) - Number(a));
          setAvailableYears(["last", ...years]);
        }
        setLoading(false);
      } catch {
        if (!mounted) return;
        setData(null);
        setError(true);
        setLoading(false);
      }
    }

    fetchContributions();
    return () => {
      mounted = false;
    };
  }, [username, selectedYear]);

  const { weeks, monthLabels, total, longest, activeDays } = useMemo(() => {
    const contributions = data?.contributions || [];
    if (!contributions.length) {
      return { weeks: [], monthLabels: [], total: 0, longest: 0, activeDays: 0 };
    }

    const sum = contributions.reduce((acc, day) => acc + day.count, 0);
    const calculatedTotal =
      selectedYear === "last"
        ? data.total?.lastYear ?? sum
        : data.total?.[selectedYear] ?? sum;

    let best = 0;
    let run = 0;
    let active = 0;
    contributions.forEach((day) => {
      if (day.count > 0) {
        active += 1;
        run += 1;
        if (run > best) best = run;
      } else {
        run = 0;
      }
    });

    const grid = [];
    let week = [];
    const firstDay = new Date(contributions[0].date).getDay();
    for (let i = 0; i < firstDay; i += 1) week.push(null);
    contributions.forEach((day) => {
      week.push(day);
      if (week.length === 7) {
        grid.push(week);
        week = [];
      }
    });
    if (week.length) {
      while (week.length < 7) week.push(null);
      grid.push(week);
    }

    const labels = [];
    let lastMonth = -1;
    grid.forEach((column, weekIndex) => {
      const firstValid = column.find(Boolean);
      if (!firstValid) return;
      const month = new Date(firstValid.date).getMonth();
      if (month !== lastMonth) {
        labels.push({ month: MONTHS[month], weekIndex });
        lastMonth = month;
      }
    });

    return {
      weeks: grid,
      monthLabels: labels,
      total: calculatedTotal,
      longest: best,
      activeDays: active,
    };
  }, [data, selectedYear]);

  if (error) {
    return (
      <div className="mt-14 border-t border-rule pt-6 md:mt-20">
        <h3 className="font-serif text-[clamp(1.5rem,2.4vw,2rem)] leading-none">
          GitHub activity
        </h3>
        <p className="mt-3 text-[15px] text-tone">
          Activity unavailable right now. The GitHub contributions API did not
          answer.
        </p>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="link"
          className="text-link mt-4"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    );
  }

  return (
    <Reveal className="mt-14 border-t border-rule pt-6 md:mt-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="font-serif text-[clamp(1.5rem,2.4vw,2rem)] leading-none">
            GitHub activity
          </h3>
          <p className="mono-label mt-2 text-tone">@{username}</p>
        </div>
        <div className="flex items-center gap-4">
          {availableYears.map((year) => (
            <button
              key={year}
              type="button"
              aria-pressed={selectedYear === year}
              onClick={() => setSelectedYear(year)}
              className={`mono-label border-b pb-1 transition-colors duration-500 ${
                selectedYear === year
                  ? "border-fg text-fg"
                  : "border-transparent text-tone hover:text-fg"
              }`}
            >
              {year === "last" ? "Past year" : year}
            </button>
          ))}
        </div>
      </div>

      <p className="sr-only">
        {loading
          ? "Loading GitHub activity."
          : `${
              selectedYear === "last" ? "Past 12 months" : selectedYear
            }: ${total} contributions, longest streak ${longest} days, ${activeDays} active days.`}
      </p>

      <div aria-hidden="true" className="mt-6 overflow-x-auto pb-2">
        {loading ? (
          <p className="mono-label py-6 text-tone">Loading activity...</p>
        ) : (
          <div className="inline-block min-w-[700px] select-none">
            <div className="relative mb-2 h-4 pl-7 font-mono text-[10px] text-tone">
              {monthLabels.map((label) => (
                <span
                  key={`${label.month}-${label.weekIndex}`}
                  className="absolute"
                  style={{ left: `${label.weekIndex * 13 + 28}px` }}
                >
                  {label.month}
                </span>
              ))}
            </div>

            <div className="flex items-start gap-2">
              <div className="flex flex-col gap-[3px] pt-[0.5px] font-mono text-[9px] leading-[10px] text-tone">
                <span className="h-[10px]">
                  <span className="sr-only">Sunday</span>
                </span>
                <span className="h-[10px]">Mon</span>
                <span className="h-[10px]" />
                <span className="h-[10px]">Wed</span>
                <span className="h-[10px]" />
                <span className="h-[10px]">Fri</span>
                <span className="h-[10px]" />
              </div>

              <div className="flex gap-[3px]">
                {weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="flex flex-col gap-[3px]">
                    {week.map((day, dayIndex) =>
                      day ? (
                        <span
                          key={day.date || dayIndex}
                          className={`h-[10px] w-[10px] rounded-[1px] border ${levelClass(day)}`}
                        />
                      ) : (
                        <span key={dayIndex} className="h-[10px] w-[10px]" />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="mono-label mt-2 text-tone md:hidden">
        Scroll sideways for the full year →
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-rule pt-4">
        <div className="mono-label flex items-center gap-2 text-tone">
          <span>Less</span>
          <span className="flex gap-1">
            {LEVELS.map((level) => (
              <span
                key={level}
                className={`h-[10px] w-[10px] rounded-[1px] border ${level}`}
              />
            ))}
          </span>
          <span>More</span>
        </div>

        <div className="mono-label flex flex-wrap gap-x-5 gap-y-2 text-tone">
          <span className="num">Total {loading ? "..." : total}</span>
          <span className="num">Best run {loading ? "..." : `${longest}d`}</span>
          <span className="num">Active {loading ? "..." : `${activeDays}d`}</span>
        </div>

        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="link"
          className="text-link"
        >
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </Reveal>
  );
}
