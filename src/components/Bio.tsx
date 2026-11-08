import SectionHeading from '@/components/SectionHeading';
import metaData from '@/data/metadata.json';

// The first paragraph in the ink, the rest in the soft ink.
export default function Bio({ bio }: { readonly bio: readonly string[] }) {
  return (
    <section className="wrap row section-y">
      <SectionHeading className="self-start lg:pt-2.5">{metaData.sections.bio}</SectionHeading>
      <div className="main sub">
        <div className="reveal text-lead flex flex-col gap-7 lg:col-span-9">
          {bio.map((paragraph, i) => (
            <p key={paragraph} className={i > 0 ? 'text-mono-text-muted' : undefined}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
