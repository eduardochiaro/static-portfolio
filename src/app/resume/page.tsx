import Experience from '@/components/Experience';
import Hero from '@/components/Hero';
import PageLayout from '@/components/PageLayout';
import Awards from '@/components/resume/Awards';
import Contributions from '@/components/resume/Contributions';
import Languages from '@/components/resume/Languages';
import SkillLevels from '@/components/resume/SkillLevels';
import metaData from '@/data/metadata.json';
import resumeData from '@/data/resume.json';
import { getContributions } from '@/lib/github';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: metaData.resume.title,
  description: metaData.resume.description,
  robots: { index: false, follow: true },
};

export default async function Resume() {
  const { personalInfo, skills, summary, experience, languages, awards } = resumeData;
  const { labels, a11y } = metaData;
  const page = metaData.resume;
  const contributions = await getContributions(personalInfo.github.split('/').pop() ?? '');
  const contact = [
    { label: labels.mail, value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { label: labels.based, value: personalInfo.location },
    { label: labels.code, value: personalInfo.github, href: `https://${personalInfo.github}` },
    { label: labels.work, value: personalInfo.linkedin, href: `https://${personalInfo.linkedin}` },
  ];

  return (
    <PageLayout current="/resume">
      <Hero prompt={page.prompt} title={page.heroName}>
        <div className="lab font-mono text-sm leading-[1.7]">
          <p>{personalInfo.name}</p>
          <p className="text-mono-text-muted">{personalInfo.role}</p>
        </div>
        <div className="main sub gap-y-8">
          <p className="text-lead lg:col-span-6">{summary}</p>
          <dl className="grid grid-cols-[4rem_minmax(0,1fr)] gap-y-2 font-mono text-sm lg:col-span-9">
            {contact.map(({ label, value, href }) => (
              <div key={label} className="contents">
                <dt className="text-mono-text-muted">{label}</dt>
                <dd>
                  {href ? (
                    <a
                      href={href}
                      className="hover:text-accent tap-target transition-colors"
                      {...(href.startsWith('https') && { target: '_blank', rel: 'noopener noreferrer' })}
                    >
                      {value}
                      {href.startsWith('https') && <span className="sr-only"> {a11y.newTab}</span>}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Hero>

      <Experience experience={experience} compact />
      <SkillLevels skills={skills} />
      <Languages languages={languages} />
      <Awards awards={awards} />
      <Contributions data={contributions} />
    </PageLayout>
  );
}
