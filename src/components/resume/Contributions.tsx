import SectionHeading from '@/components/SectionHeading';
import ContributionGraph from '@/components/resume/ContributionGraph';
import metaData from '@/data/metadata.json';
import type { Contributions as ContributionsType } from '@/lib/github';

// Server shell: the heading and the build-time calendar. The graph itself is a client island that refreshes from the server.
export default function Contributions({ data }: { readonly data: ContributionsType | null }) {
  if (!data || data.weeks.length === 0) return null;

  return (
    <section className="wrap row gap-y-6 pb-16 lg:pb-28">
      <SectionHeading className="self-start">{metaData.sections.contributions}</SectionHeading>
      <div className="main">
        <ContributionGraph initial={data} totalLabel={metaData.labels.commitsLastYear} />
      </div>
    </section>
  );
}
