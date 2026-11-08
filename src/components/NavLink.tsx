import Link from 'next/link';

type NavLinkProps = {
  readonly href: string;
  readonly label: string;
  readonly active?: boolean;
};

// The current page carries the signal underline, like every secondary link.
export default function NavLink({ href, label, active = false }: NavLinkProps) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={`tap-target hover:text-accent transition-colors ${active ? 'text-mono-text pb-[3px] shadow-[inset_0_-2px_0_var(--color-accent)]' : ''}`}
    >
      {label}
    </Link>
  );
}
