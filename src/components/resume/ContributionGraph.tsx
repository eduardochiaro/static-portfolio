'use client';

import { useEffect, useState } from 'react';
import type { Contributions } from '@/lib/github';

/** Served next to the page; scripts/contributions.mjs writes it at build time and from the server's weekly cron. */
const CONTRIBUTIONS_URL = '/contributions.json';
/** Weeks shown on a phone, where a full year would shrink each day to a few pixels. */
const PHONE_WEEKS = 26;
// GitHub's dark-theme greens; the empty day stays on the site's warm ink.
const LEVELS = ['bg-mono-border', 'bg-[#0e4429]', 'bg-[#006d32]', 'bg-[#26a641]', 'bg-[#39d353]'];

/** 0 = none, 1-4 = quartile among active days, so one huge day doesn't darken the rest. */
function level(count: number, cuts: readonly number[]): number {
  if (count === 0) return 0;
  return 1 + cuts.filter((cut) => count > cut).length;
}

export type ContributionGraphProps = {
  readonly initial: Contributions;
  readonly totalLabel: string;
};

// The year as GitHub draws it: one column per week, one cell per day.
// Renders the build-time calendar, then swaps in the server's copy, which a weekly cron keeps fresh without a rebuild.
export default function ContributionGraph({ initial, totalLabel }: ContributionGraphProps) {
  const [data, setData] = useState(initial);

  useEffect(() => {
    fetch(CONTRIBUTIONS_URL, { cache: 'no-cache' })
      .then((res) => (res.ok ? res.json() : null))
      .then((fresh: Contributions | null) => {
        if (fresh && Array.isArray(fresh.weeks) && fresh.weeks.length > 0) setData(fresh);
      })
      .catch(() => {}); // ponytail: keep the build-time calendar on any failure
  }, []);

  const active = data.weeks
    .flat()
    .map((day) => day.count)
    .filter(Boolean)
    .sort((a, b) => a - b);
  const cuts = [0.25, 0.5, 0.75].map((q) => active[Math.floor(active.length * q)] ?? 0);
  const firstOnPhone = data.weeks.length - PHONE_WEEKS;

  return (
    <>
      {/* Hover detail for mouse users; the total below carries the same information for everyone */}
      <div className="flex gap-[3px]" aria-hidden="true">
        {data.weeks.map((week, i) => (
          <div key={week[0]?.date ?? i} className={`flex flex-1 flex-col gap-[3px] ${i === 0 ? 'justify-end' : ''} ${i < firstOnPhone ? 'max-lg:hidden' : ''}`}>
            {week.map((day) => (
              <span key={day.date} title={`${day.count} · ${day.date}`} className={`aspect-square rounded-[2px] ${LEVELS[level(day.count, cuts)]}`} />
            ))}
          </div>
        ))}
      </div>
      <p className="text-mono-text-muted mt-4 font-mono text-sm">
        {data.total.toLocaleString('en-US')} {totalLabel}
      </p>
    </>
  );
}
