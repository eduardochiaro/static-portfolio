import SectionHeading from '@/components/SectionHeading';
import metaData from '@/data/metadata.json';
import type { Contributions as ContributionsType } from '@/lib/github';

/** Weeks shown on a phone, where a full year would shrink each day to a few pixels. */
const PHONE_WEEKS = 26;
const LEVELS = ['bg-mono-border', 'bg-accent/30', 'bg-accent/60', 'bg-accent'];

/** 0 = none, 1-3 = thirds of the busiest day in the range. */
function level(count: number, max: number): number {
  if (count === 0) return 0;
  return Math.min(3, Math.ceil((count / max) * 3));
}

// The year as GitHub draws it: one column per week, one cell per day, in the signal colour.
export default function Contributions({ data }: { readonly data: ContributionsType | null }) {
  if (!data || data.weeks.length === 0) return null;

  const max = Math.max(...data.weeks.flat().map((day) => day.count), 1);
  const firstOnPhone = data.weeks.length - PHONE_WEEKS;

  return (
    <section className="wrap row gap-y-6 pb-16 lg:pb-28">
      <SectionHeading className="self-start">{metaData.sections.contributions}</SectionHeading>
      <div className="main">
        {/* Hover detail for mouse users; the total below carries the same information for everyone */}
        <div className="bg-mono-card flex gap-[3px] p-5 lg:p-8" aria-hidden="true">
          {data.weeks.map((week, i) => (
            <div
              key={week[0]?.date ?? i}
              className={`flex flex-1 flex-col gap-[3px] ${i === 0 ? 'justify-end' : ''} ${i < firstOnPhone ? 'max-lg:hidden' : ''}`}
            >
              {week.map((day) => (
                <span key={day.date} title={`${day.count} · ${day.date}`} className={`aspect-square ${LEVELS[level(day.count, max)]}`} />
              ))}
            </div>
          ))}
        </div>
        <p className="text-mono-text-muted mt-4 font-mono text-sm">
          {data.total.toLocaleString('en-US')} {metaData.labels.commitsLastYear}
        </p>
      </div>
    </section>
  );
}
