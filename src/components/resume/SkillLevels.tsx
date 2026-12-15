import SectionHeading from '@/components/SectionHeading';
import type { SkillType } from '@/components/Skills';
import metaData from '@/data/metadata.json';
import { byLevel } from '@/lib/skills';

// One column per level, the strongest in the signal colour. Stays three across on a phone: the lists are short.
export default function SkillLevels({ skills }: { readonly skills: readonly SkillType[] }) {
  if (skills.length === 0) return null;

  return (
    <section className="wrap row section-y gap-y-6">
      <SectionHeading className="self-start">{metaData.sections.skillLevels}</SectionHeading>
      <div className="main grid grid-cols-3 gap-x-6 gap-y-8 lg:grid-cols-9">
        {byLevel(skills).map(([level, names], i) => (
          <dl key={level} className="reveal lg:col-span-3">
            <dt className={`mb-2.5 font-mono text-sm ${i === 0 ? 'text-accent' : 'text-mono-text-muted'}`}>{level}</dt>
            {names.map((name) => (
              <dd key={name} className="text-[1.1875rem] leading-[1.7]">
                {name}
              </dd>
            ))}
          </dl>
        ))}
      </div>
    </section>
  );
}
