import SectionHeading from '@/components/SectionHeading';
import metaData from '@/data/metadata.json';

export type ExperienceType = {
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate?: string | null;
  description: string;
  responsibilities: readonly string[];
  tags: readonly string[];
};

type ExperienceProps = {
  readonly experience: readonly ExperienceType[];
  /** Leaves out the responsibilities bullets */
  readonly compact?: boolean;
  readonly heading?: string;
};

/** "2019-05-01" → "2019.05" */
const yearMonth = (date: string) => date.slice(0, 7).replace('-', '.');

/** "8 roles · 4 countries", counting the last part of each location */
function summary(experience: readonly ExperienceType[]): string {
  const countries = new Set(experience.map((exp) => exp.location.split(',').pop()?.trim()));
  const { roles, countries: countriesLabel } = metaData.labels;
  return `${experience.length} ${roles} · ${countries.size} ${countriesLabel}`;
}

// A log: date range in the label column (the current role marked with the signal bar), the role on the grid.
export default function Experience({ experience, compact = false, heading = metaData.sections.experience }: ExperienceProps) {
  return (
    <section className="wrap section-y">
      <div className="row mb-2">
        <SectionHeading>{heading}</SectionHeading>
        <p className="main text-mono-text-muted text-right font-mono text-sm max-lg:hidden">{summary(experience)}</p>
      </div>
      <ol>
        {experience.map((exp) => {
          const current = !exp.endDate;

          return (
            <li key={`${exp.company}-${exp.startDate}`} className="reveal row gap-y-3 py-6 lg:py-9">
              <p className="lab label self-start tabular-nums lg:pt-2.5">
                <span className={`h-1 w-6 shrink-0 ${current ? 'bg-accent' : 'bg-mono-border'}`} aria-hidden="true" />
                <span>
                  {yearMonth(exp.startDate)} —{' '}
                  <span className={current ? 'text-mono-text' : undefined}>{exp.endDate ? yearMonth(exp.endDate) : metaData.labels.now}</span>
                </span>
              </p>
              <div className="main sub gap-y-2">
                <h3 className="font-display text-title font-bold tracking-[-0.02em] lg:col-span-6">{exp.position}</h3>
                <p className="lg:col-span-6 lg:col-start-1">
                  {exp.company} <span className="text-mono-text-muted">· {exp.location}</span>
                </p>
                {exp.description && <p className="max-w-[62ch] lg:col-span-6 lg:col-start-1">{exp.description}</p>}
                {!compact && exp.responsibilities.length > 0 && (
                  <ul className="marker:text-accent list-disc space-y-1.5 pl-5 lg:col-span-6 lg:col-start-1">
                    {exp.responsibilities.map((resp) => (
                      <li key={resp}>{resp}</li>
                    ))}
                  </ul>
                )}
                {exp.tags.length > 0 && (
                  <p className="text-mono-text-muted mt-1 font-mono text-sm leading-[1.6] lg:col-span-6 lg:col-start-1">{exp.tags.join(' · ')}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
