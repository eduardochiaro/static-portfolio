import SectionHeading from '@/components/SectionHeading';
import { entryCount, type NoteType } from '@/lib/notes';
import Link from 'next/link';

type NoteListProps = {
  readonly heading: string;
  readonly notes: readonly NoteType[];
  /** Entry count shown at the right of the heading row; defaults to the notes listed */
  readonly total?: number;
};

// One row per note: ISO date in the label column, title in the main column.
export default function NoteList({ heading, notes, total = notes.length }: NoteListProps) {
  return (
    <section className="wrap section-y">
      <div className="row mb-2">
        <SectionHeading>{heading}</SectionHeading>
        <p className="main text-mono-text-muted text-right font-mono text-sm max-lg:hidden">{entryCount(total)}</p>
      </div>
      <ul>
        {notes.map((note) => (
          <li key={note.slug} className="reveal">
            <Link href={`/notes/${note.slug}`} className="group row gap-y-1 py-4 lg:items-baseline">
              <time dateTime={note.date} className="lab label tabular-nums">
                {note.date}
              </time>
              <span className="main font-display group-hover:text-accent text-2xl leading-[1.2] font-bold tracking-[-0.02em] transition-colors lg:text-[1.75rem]">
                {note.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
