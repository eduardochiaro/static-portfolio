// Server component: only the Clock hydrates, so Footer's build-time year can never mismatch.
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import metaData from '@/data/metadata.json';
import { NOTES_ENABLED } from '@/lib/flags';
import type { ReactNode } from 'react';

type PageLayoutProps = {
  /** Path of the current section, e.g. "/resume", for the nav's current marker */
  readonly current?: string;
  readonly children: ReactNode;
};

export default function PageLayout({ current, children }: PageLayoutProps) {
  const { pages } = metaData.header;
  const visible = NOTES_ENABLED ? pages : pages.filter((page) => page.path !== '/notes');

  return (
    <div className="flex min-h-screen flex-col">
      <Header pages={visible} current={current} />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
