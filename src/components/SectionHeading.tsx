import type { ReactNode } from 'react';

type SectionHeadingProps = {
  readonly children: ReactNode;
  readonly className?: string;
};

// A file-name label in the left column, led by the logo's bar.
export default function SectionHeading({ children, className = '' }: SectionHeadingProps) {
  return (
    <h2 className={`lab label ${className}`}>
      <span className="bar" aria-hidden="true" />
      {children}
    </h2>
  );
}
