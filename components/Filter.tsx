"use client";
import { useState, type ReactNode } from "react";
export function Tabs({
  values,
  active,
  select,
}: {
  values: string[];
  active: string;
  select: (value: string) => void;
}) {
  return (
    <div className="tabs" role="group" aria-label="Filter results">
      {values.map((value) => (
        <button
          key={value}
          data-filter={value}
          aria-pressed={active === value}
          onClick={() => select(value)}
        >
          {value}
        </button>
      ))}
    </div>
  );
}
export function SeasonFilter({
  items,
}: {
  items: { seasons: string; content: ReactNode }[];
}) {
  const [season, setSeason] = useState("All");
  const shown = items.filter(
    (item) => season === "All" || item.seasons.includes(season),
  );
  return (
    <>
      <Tabs
        values={["All", "Spring", "Summer", "Autumn", "Winter"]}
        active={season}
        select={setSeason}
      />
      <p className="status" role="status">
        {shown.length} experiences
      </p>
      <div data-results>{shown.map((item) => item.content)}</div>
    </>
  );
}
