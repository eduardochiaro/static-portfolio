import Hero from '@/components/Hero';
import PageLayout from '@/components/PageLayout';
import SectionHeading from '@/components/SectionHeading';
import metaData from '@/data/metadata.json';
import pebbleData from '@/data/pebble.json';
import { slug } from '@/lib/slug';
import type { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: metaData.pebble.title,
  description: metaData.pebble.description,
  robots: { index: false, follow: true },
};

const PEBBLE_IMAGE_SIZES: Record<string, { w: number; h: number }> = {
  basalt: { w: 144, h: 168 },
  chalk: { w: 180, h: 180 },
  emery: { w: 200, h: 228 },
  gabbro: { w: 260, h: 260 },
};

const DEFAULT_IMAGE_SIZE = PEBBLE_IMAGE_SIZES.basalt;

export default function Pebble() {
  const { hero, sections } = pebbleData;
  const page = metaData.pebble;

  return (
    <PageLayout current="/pebble">
      <Hero prompt={page.prompt} title={hero.title}>
        <div className="main sub gap-y-8">
          <p className="text-lead lg:col-span-6">{hero.description}</p>
          <ul className="text-mono-text-muted flex flex-wrap gap-x-7 gap-y-3 font-mono text-sm lg:col-span-9 pointer-coarse:gap-y-5">
            {sections.map((section) => (
              <li key={section.title}>
                <a href={`#${slug(section.title)}`} className="hover:text-accent tap-target flex items-center gap-3 transition-colors">
                  <span className="bar" aria-hidden="true" />
                  {section.title.toLowerCase()}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Hero>

      {sections.map((section) => (
        <section className="wrap row section-y gap-y-6" key={section.title} id={slug(section.title)}>
          <SectionHeading className="self-start lg:pt-2.5">{section.title.toLowerCase()}</SectionHeading>
          <div className="main">
            <p className="text-lead max-w-[30em]">{section.content}</p>
            <ul className="mt-10 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {section.watchfaces?.map((watchface) => {
                const size = PEBBLE_IMAGE_SIZES[watchface.type] ?? DEFAULT_IMAGE_SIZE;
                return (
                  <li key={watchface.title} className="reveal bg-mono-card flex flex-col items-start px-6 pt-10 pb-8">
                    <div className={`pebble ${watchface.type} self-center`}>
                      {/* Decorative: the h3 below already names the watchface */}
                      <Image src={watchface.image} alt="" width={size.w} height={size.h} />
                    </div>
                    <h3 className="font-display mt-8 text-xl font-bold tracking-tight">{watchface.title}</h3>
                    <p className="mt-2 max-w-[36ch] text-base leading-relaxed">{watchface.content}</p>
                    <a href={watchface.url} target="_blank" rel="noopener noreferrer" className="link tap-target mt-auto pt-6 text-sm">
                      {page.storeLink} <span aria-hidden="true">↗</span>
                      {/* 19 identical labels are indistinguishable in a screen reader's link list */}
                      <span className="sr-only">
                        : {watchface.title} {metaData.a11y.newTab}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}
    </PageLayout>
  );
}
