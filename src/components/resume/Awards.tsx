import SectionHeading from '@/components/SectionHeading';
import metaData from '@/data/metadata.json';

export type AwardsType = {
  title: string;
  date: string;
};

export default function Awards({ awards }: { readonly awards: readonly AwardsType[] }) {
  return (
    <section className="wrap row gap-y-6 pb-16 lg:pb-28">
      <SectionHeading className="self-start">{metaData.sections.awards}</SectionHeading>
      <dl className="main sub gap-y-6">
        {awards.map((award) => (
          <div key={award.title} className="lg:col-span-6">
            <dt className="text-mono-text-muted mb-2.5 font-mono text-sm tabular-nums">{award.date.slice(0, 7).replace('-', '.')}</dt>
            <dd className="text-[1.1875rem]">{award.title}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
