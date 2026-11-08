import ButtonLink from '@/components/ButtonLink';
import SectionHeading from '@/components/SectionHeading';
import metaData from '@/data/metadata.json';
import Image from 'next/image';

type FeaturedProjectProps = {
  readonly title: string;
  readonly imageUrl?: string;
  readonly description: readonly string[];
  readonly url?: string;
  readonly urlText?: string;
};

// The one full-bleed field on the page: the side project, title at display size, picture beside it.
export default function FeaturedProject({ title, imageUrl, description, url, urlText }: FeaturedProjectProps) {
  return (
    <section className="bg-mono-card section-y">
      <div className="wrap row gap-y-8">
        <SectionHeading className="self-start lg:pt-7">{metaData.sections.featured}</SectionHeading>
        <div className="main sub items-center gap-y-10">
          <div className="reveal flex flex-col items-start gap-6 lg:col-span-4">
            <h3 className="heavy text-head">{title}</h3>
            {description.map((paragraph) => (
              <p key={paragraph} className="text-[1.3125rem] leading-[1.45]">
                {paragraph}
              </p>
            ))}
            {url && urlText && (
              <ButtonLink href={url} className="mt-2">
                {urlText}
              </ButtonLink>
            )}
          </div>
          {imageUrl && <Image src={imageUrl} alt="" width={1200} height={900} className="reveal h-auto w-full lg:col-span-5" />}
        </div>
      </div>
    </section>
  );
}
