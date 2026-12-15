import metaData from '@/data/metadata.json';
import type { CSSProperties, ReactNode } from 'react';

export type HeroProps = {
  /** Shell command shown above the title, after the ~/logo prompt */
  readonly prompt: string;
  readonly title: string;
  /** Home: the name, one word per line, at the largest size */
  readonly full?: boolean;
  /** The row under the title, laid on the page grid */
  readonly children?: ReactNode;
};

export default function Hero({ prompt, title, full = false, children }: HeroProps) {
  const lines = full ? title.split(' ') : [title];

  return (
    // Inner pages keep the hero short so the first entry shows above a laptop fold
    <section className={`wrap pt-12 pb-16 ${full ? 'lg:pt-30 lg:pb-28' : 'lg:pt-8 lg:pb-0'}`}>
      <p className="text-mono-text-muted mb-7 font-mono text-[0.9375rem]">
        <span className="text-accent">~/{metaData.header.logo}</span> $ {prompt}
      </p>
      <h1 className={`heavy ${full ? 'text-hero' : 'text-head'}`}>
        <span className="sr-only">{title}</span>
        <span aria-hidden="true">
          {lines.map((line, i) => (
            <span key={line} className="mask-line" style={{ '--i': i } as CSSProperties}>
              <span className={i === lines.length - 1 ? 'cursor' : undefined}>{line}</span>
            </span>
          ))}
        </span>
      </h1>
      {children && <div className={`row fade-up mt-12 gap-y-8 ${full ? 'lg:mt-24 lg:items-end' : 'lg:mt-8'}`}>{children}</div>}
    </section>
  );
}
