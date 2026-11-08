import SectionHeading from '@/components/SectionHeading';
import metaData from '@/data/metadata.json';

export type LanguageType = {
  name: string;
  level: string;
};

export default function Languages({ languages }: { readonly languages: readonly LanguageType[] }) {
  return (
    <section className="wrap row gap-y-6 pb-16 lg:pb-28">
      <SectionHeading className="self-start">{metaData.sections.languages}</SectionHeading>
      <div className="main grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-9">
        {languages.map((language) => (
          <dl key={language.name} className="lg:col-span-3">
            <dt className="text-mono-text-muted mb-2.5 font-mono text-sm">{language.level.toLowerCase()}</dt>
            <dd className="text-[1.1875rem]">{language.name}</dd>
          </dl>
        ))}
      </div>
    </section>
  );
}
