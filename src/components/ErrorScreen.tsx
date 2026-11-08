import LogoIcon from '@/components/icons/Logo';
import type { ReactNode } from 'react';

type ErrorScreenProps = {
  readonly code: string;
  readonly message: string;
  readonly children: ReactNode;
};

export default function ErrorScreen({ code, message, children }: ErrorScreenProps) {
  return (
    <div className="wrap flex min-h-svh flex-col justify-center gap-8">
      <LogoIcon className="fill-mono-text h-[25px] w-[30px]" aria-hidden="true" />
      <h1 className="heavy text-display">
        <span className="mask-line">
          <span className="cursor">{code}</span>
        </span>
      </h1>
      <p className="text-lead fade-up max-w-[30ch]">{message}</p>
      <div className="fade-up">{children}</div>
    </div>
  );
}
