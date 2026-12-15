import SectionHeading from '@/components/SectionHeading';
import metaData from '@/data/metadata.json';

export type AwardsType = {
  title: string;
  date: string;
  /** Who gave it, shown under the title; links out when `url` is set */
  issuer?: string;
  url?: string;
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
            {award.issuer && (
              <dd className="text-mono-text-muted mt-1.5 text-base">
                {award.url ? (
                  <a href={award.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent tap-target transition-colors">
                    {award.issuer} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> {metaData.a11y.newTab}</span>
                  </a>
                ) : (
                  award.issuer
                )}
              </dd>
            )}
          </div>
        ))}
      </dl>
    </section>
  );
}
