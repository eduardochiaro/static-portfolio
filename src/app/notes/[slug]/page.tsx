import PageLayout from '@/components/PageLayout';
import metaData from '@/data/metadata.json';
import { getNote, getNotes } from '@/lib/notes';
import { slug as toSlug } from '@/lib/slug';
import { marked } from 'marked';
import type { Metadata } from 'next';
import Link from 'next/link';

type NotePageProps = {
  readonly params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getNotes().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  return { title: note.title, robots: { index: false, follow: true } };
}

/** Gives every h2 an id and returns them as a table of contents. */
function withAnchors(html: string): { html: string; toc: { id: string; text: string }[] } {
  const toc: { id: string; text: string }[] = [];
  const out = html.replace(/<h2>(.*?)<\/h2>/g, (_, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, '');
    const id = toSlug(text);
    toc.push({ id, text });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

export default async function Note({ params }: NotePageProps) {
  const { slug } = await params;
  const notes = getNotes();
  const index = notes.findIndex((note) => note.slug === slug);
  const note = notes[index];
  const { html, toc } = withAnchors(await marked.parse(note.content));
  const newer = notes[index - 1];
  const older = notes[index + 1];
  const page = metaData.notes;

  return (
    <PageLayout current="/notes">
      <header className="wrap row gap-y-6 pt-10 pb-8 lg:pt-26 lg:pb-14">
        <p className="lab label self-start">
          <Link href="/notes" className="hover:text-accent tap-target transition-colors">
            {page.backLink}
          </Link>
        </p>
        <div className="main">
          <p className="text-mono-text-muted mb-6 font-mono text-sm">
            <time dateTime={note.date} className="text-accent">
              {note.date}
            </time>{' '}
            · {page.publishedLabel}
          </p>
          <h1 className="heavy cursor max-w-[15em] text-[clamp(2.5rem,5.4vw,5rem)] leading-[0.98] tracking-[-0.035em] text-balance">{note.title}</h1>
        </div>
      </header>

      <div className="wrap row items-start gap-y-10 pb-16 lg:pb-24">
        {toc.length > 1 && (
          <nav aria-label={metaData.a11y.toc} className="lab text-mono-text-muted sticky top-8 flex flex-col gap-3.5 font-mono text-sm max-lg:hidden">
            <span className="text-mono-text">{page.contents}</span>
            {toc.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="group hover:text-mono-text flex items-center gap-3 transition-colors">
                <span className="bg-mono-border group-hover:bg-accent h-1 w-6 shrink-0 transition-colors" aria-hidden="true" />
                {item.text}
              </a>
            ))}
          </nav>
        )}
        <article className="note-body lg:col-[4/12] xl:col-[4/10]" dangerouslySetInnerHTML={{ __html: html }} />
      </div>

      <nav className="wrap row gap-y-4 pb-16 lg:pb-28" aria-label={metaData.a11y.noteNav}>
        <p className="lab label self-start lg:pt-6">
          <span className="bar" aria-hidden="true" />
          {page.navHeading}
        </p>
        <div className="main grid gap-2 sm:grid-cols-2">
          {[
            { label: page.olderLabel, note: older, empty: page.olderEmpty, align: '' },
            { label: page.newerLabel, note: newer, empty: page.newerEmpty, align: 'sm:text-right' },
          ].map(({ label, note: target, empty, align }) =>
            target ? (
              <Link key={label} href={`/notes/${target.slug}`} className={`group bg-mono-card flex flex-col gap-1.5 px-7 py-6 ${align}`}>
                <span className="text-mono-text-muted font-mono text-sm">
                  {label} · {target.date}
                </span>
                <span className="font-display group-hover:text-accent text-[1.375rem] leading-[1.2] font-bold tracking-[-0.01em] transition-colors">
                  {target.title}
                </span>
              </Link>
            ) : (
              <p key={label} className={`bg-mono-card flex flex-col gap-1.5 px-7 py-6 ${align}`}>
                <span className="text-mono-text-muted font-mono text-sm">{label}</span>
                <span className="text-mono-text-muted">{empty}</span>
              </p>
            ),
          )}
        </div>
      </nav>
    </PageLayout>
  );
}
