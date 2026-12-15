import Clock from '@/components/Clock';
import NavLink from '@/components/NavLink';
import LogoIcon from '@/components/icons/Logo';
import metaData from '@/data/metadata.json';
import Link from 'next/link';

type HeaderProps = {
  readonly pages: readonly { name: string; path: string }[];
  /** Path of the current section, e.g. "/resume" */
  readonly current?: string;
};

// Logo in the label column, mono nav in the main column. Three short words fit a phone, so no menu.
export default function Header({ pages, current }: HeaderProps) {
  const { header, a11y } = metaData;

  return (
    <header className="wrap row py-7 max-lg:flex max-lg:items-center max-lg:justify-between lg:items-center">
      <Link href="/" className="lab tap-target group flex w-fit items-center gap-3 pointer-coarse:min-h-11" aria-label={`${header.title}, ${a11y.home}`}>
        <LogoIcon className="fill-mono-text group-hover:fill-accent h-[25px] w-[30px] shrink-0 transition-colors" aria-hidden="true" />
        <span className="font-display text-lg font-bold tracking-[-0.01em] max-lg:hidden">{header.logo}</span>
      </Link>
      <nav aria-label={a11y.mainNav} className="main text-mono-text-muted flex items-center justify-between font-mono text-sm">
        <span className="flex gap-5 lg:gap-7">
          {pages.map((page) => (
            <NavLink key={page.path} href={page.path} label={page.name} active={current === page.path} />
          ))}
        </span>
        <span className="max-lg:hidden">
          <Clock place={header.place} timeZone={header.timeZone} />
        </span>
      </nav>
    </header>
  );
}
