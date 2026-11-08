import metaData from '@/data/metadata.json';
import Link from 'next/link';
import type { ReactNode } from 'react';

type ButtonLinkProps = {
  readonly href: string;
  readonly children: ReactNode;
  readonly className?: string;
  readonly target?: string;
};

// The E's bar as a button: flat, square, mono label, ink fill, signal on hover, full width on a phone.
// Shared with the error pages' retry <button>.
export const BUTTON_CLASSES =
  'inline-flex min-h-12 items-center justify-between gap-7 bg-mono-text px-[18px] font-mono text-[0.9375rem] font-medium text-mono-bg transition-[background-color,translate] duration-200 hover:bg-accent active:translate-y-px max-sm:w-full';

export default function ButtonLink({ href, children, className = '', target }: ButtonLinkProps) {
  const newTab = target === '_blank';

  return (
    <Link href={href} className={`${BUTTON_CLASSES} ${className}`.trim()} target={target} rel={newTab ? 'noopener noreferrer' : undefined}>
      <span>
        {children}
        {newTab && <span className="sr-only"> {metaData.a11y.newTab}</span>}
      </span>
      <span aria-hidden="true">{newTab ? '↗' : '→'}</span>
    </Link>
  );
}
