import SectionHeading from '@/components/SectionHeading';
import metaData from '@/data/metadata.json';
import { byLevel } from '@/lib/skills';
import type { ReactNode } from 'react';

export type SkillType = {
  name: string;
  level: string;
};

// One numbered line of the code block. Gutter numbers are decoration.
function Line({ n, children }: { readonly n: number; readonly children: ReactNode }) {
  return (
    <div className="grid grid-cols-[2ch_minmax(0,1fr)] gap-x-[2ch]">
      <span className="text-mono-faint text-right select-none" aria-hidden="true">
        {n}
      </span>
      {children}
    </div>
  );
}

// Skills as the source file they'd be in. Each value is its own token, so long lines wrap like
// formatted code instead of being clipped.
export default function Skills({ skills }: { readonly skills: readonly SkillType[] }) {
  if (skills.length === 0) return null;
  const groups = byLevel(skills);

  return (
    <section className="wrap row section-y">
      <SectionHeading className="self-start lg:pt-7">{metaData.sections.skills}</SectionHeading>
      <div className="main sub">
        <div
          role="figure"
          aria-label={metaData.a11y.skills}
          className="reveal bg-mono-card min-w-0 px-5 py-6 font-mono text-[0.9375rem] leading-[1.8] lg:col-span-9 lg:px-7 lg:text-base"
        >
          <Line n={1}>
            <span className="text-mono-faint">{metaData.home.skillsComment}</span>
          </Line>
          <Line n={2}>
            <span>
              <span className="text-mono-text-muted">export const</span> skills = {'{'}
            </span>
          </Line>
          {groups.map(([level, names], i) => (
            <Line key={level} n={i + 3}>
              <span className="flex flex-wrap gap-x-[1ch] pl-[4ch]">
                <span className="ml-[-2ch]">{level}: [</span>
                {names.map((name, j) => (
                  <span key={name} className="text-accent">
                    &apos;{name}&apos;{j < names.length - 1 ? ',' : <span className="text-mono-text"> ],</span>}
                  </span>
                ))}
              </span>
            </Line>
          ))}
          <Line n={groups.length + 3}>
            <span>
              {'}'} <span className="text-mono-text-muted">as const</span>;
            </span>
          </Line>
        </div>
      </div>
    </section>
  );
}
