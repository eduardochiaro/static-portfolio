import Bio from '@/components/Bio';
import ButtonLink from '@/components/ButtonLink';
import FeaturedProject from '@/components/FeaturedProject';
import Hero from '@/components/Hero';
import NoteList from '@/components/NoteList';
import PageLayout from '@/components/PageLayout';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import homeData from '@/data/home.json';
import metaData from '@/data/metadata.json';
import resumeData from '@/data/resume.json';
import { NOTES_ENABLED } from '@/lib/flags';
import { getNotes } from '@/lib/notes';

const LATEST_NOTES = 4;

export default function Home() {
  const { hero, bio, projects, featuredProject } = homeData;
  const { skills, experience, personalInfo } = resumeData;
  const { labels, author } = metaData;
  const page = metaData.home;
  const notes = getNotes();
  const latest = experience[0];
  const since = experience.reduce((min, exp) => (exp.startDate < min ? exp.startDate : min), latest?.startDate ?? '').slice(0, 4);
  const facts = [
    latest && { label: labels.role, value: `${latest.position} @ ${latest.company}` }, // no-break: "@ Company" wraps as one
    { label: labels.based, value: personalInfo.location },
    since && { label: labels.since, value: since },
    ...page.facts,
  ].filter((fact) => !!fact);

  return (
    <PageLayout>
      <Hero prompt={page.prompt} title={hero.name} full>
        <p className="lab label">{hero.title.toLowerCase()}</p>
        <div className="main sub items-end gap-y-8">
          <div className="flex flex-col items-start gap-7 lg:col-span-5">
            <p className="text-lead max-w-[22em] text-pretty">{hero.slogan}</p>
            <div className="flex w-full flex-wrap items-center gap-x-7 gap-y-5">
              <ButtonLink href="/resume">{page.experienceLink}</ButtonLink>
              <a href={`mailto:${author.email}`} className="link tap-target">
                {author.email}
              </a>
            </div>
          </div>
          <dl className="grid grid-cols-[4rem_minmax(0,1fr)] gap-x-3 gap-y-2.5 font-mono text-sm lg:col-span-4">
            {facts.map((fact) => (
              <div key={fact.label} className="contents">
                <dt className="text-mono-text-muted">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Hero>

      <Bio bio={bio} />
      <Skills skills={skills} />
      <FeaturedProject {...featuredProject} />
      <Projects projects={projects} />
      {NOTES_ENABLED && <NoteList heading={metaData.sections.notes} notes={notes.slice(0, LATEST_NOTES)} total={notes.length} />}
    </PageLayout>
  );
}
