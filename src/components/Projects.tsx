import SectionHeading from '@/components/SectionHeading';
import metaData from '@/data/metadata.json';
import Image from 'next/image';

export type ProjectType = {
  title: string;
  description: string;
  imageUrl: string;
  buttonText: string;
  buttonUrl: string;
  /** Short kind, set in the label column, e.g. "zsh theme" */
  label?: string;
};

/** "Impact (v2.1.0)" → ["Impact", "v2.1.0"] */
function splitVersion(title: string): [string, string?] {
  const match = title.match(/^(.*?)\s*\((v[\w.-]+)\)$/);
  return match ? [match[1], match[2]] : [title];
}

// A ledger: each project is one row on the grid and one link. The title takes the signal on hover.
export default function Projects({ projects }: { readonly projects: readonly ProjectType[] }) {
  return (
    <section className="wrap section-y">
      <div className="row mb-2">
        <SectionHeading>{metaData.sections.projects}</SectionHeading>
      </div>
      <ul>
        {projects.map((project) => {
          const [name, version] = splitVersion(project.title);
          return (
            <li key={project.title} className="reveal">
              <a href={project.buttonUrl} target="_blank" rel="noopener noreferrer" className="group row gap-y-3 py-6 lg:items-center lg:py-7">
                <span className="lab label">{project.label}</span>
                <span className="main sub items-center gap-y-3">
                  {/* Title over its description, so the screenshot gets 4 tracks and stays legible */}
                  <span className="flex flex-col gap-3 lg:col-span-5">
                    <span className="font-display group-hover:text-accent text-[2.25rem] leading-[1.05] font-black tracking-[-0.035em] transition-colors lg:text-[2.75rem]">
                      {name}
                      {version && <span className="text-mono-text-muted ml-2 text-[0.5em] font-medium tracking-normal">{version}</span>}
                    </span>
                    <span className="flex flex-col gap-1.5">
                      <span>{project.description}</span>
                      <span className="text-mono-text-muted group-hover:text-mono-text font-mono text-sm transition-colors">
                        {project.buttonText} <span aria-hidden="true">↗</span>
                        <span className="sr-only"> {metaData.a11y.newTab}</span>
                      </span>
                    </span>
                  </span>
                  <Image
                    src={project.imageUrl}
                    alt=""
                    width={800}
                    height={500}
                    className="bg-mono-card aspect-[16/10] w-full object-cover max-lg:-order-1 max-lg:max-w-80 lg:col-span-4"
                  />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
