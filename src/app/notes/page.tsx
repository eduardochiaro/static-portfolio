import Hero from '@/components/Hero';
import NoteList from '@/components/NoteList';
import PageLayout from '@/components/PageLayout';
import metaData from '@/data/metadata.json';
import { getNotes } from '@/lib/notes';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: metaData.notes.title,
  description: metaData.notes.description,
  robots: { index: false, follow: true },
};

export default function Notes() {
  const notes = getNotes();
  const page = metaData.notes;
  const years = [...new Set(notes.map((note) => note.date.slice(0, 4)))];

  return (
    <PageLayout current="/notes">
      <Hero prompt={page.prompt} title={page.heroName}>
        <p className="main text-lead max-w-[30em]">{page.description}</p>
      </Hero>

      {years.map((year) => (
        <NoteList key={year} heading={year} notes={notes.filter((note) => note.date.startsWith(year))} />
      ))}
    </PageLayout>
  );
}
