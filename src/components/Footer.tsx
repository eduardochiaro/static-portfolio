import LogoIcon from '@/components/icons/Logo';
import metaData from '@/data/metadata.json';

// A compact contact row on the same grid as every section.
export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { author, footer, labels, a11y } = metaData;

  return (
    <footer className="bg-mono-card mt-16 py-14 lg:mt-28">
      <div className="wrap row gap-y-7 lg:items-baseline lg:gap-y-7">
        <p className="lab label">
          <span className="text-accent">$</span> {labels.mail}
        </p>
        <div className="main sub items-baseline gap-y-5">
          <a href={`mailto:${author.email}`} className="link tap-target justify-self-start text-lg lg:col-span-5">
            {author.email}
          </a>
          <span className="text-mono-text-muted flex flex-col gap-1.5 font-mono text-sm lg:col-span-4 lg:text-right pointer-coarse:gap-4">
            {footer.links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-accent tap-target transition-colors">
                {link.text}
                <span className="sr-only"> {a11y.newTab}</span>
              </a>
            ))}
          </span>
        </div>
        <p className="lab label">
          <LogoIcon className="fill-mono-text h-[18px] w-[22px]" aria-hidden="true" />© {currentYear}
        </p>
        <p className="main text-mono-text-muted font-mono text-sm">{footer.text}</p>
      </div>
    </footer>
  );
}
