'use client';

import { BUTTON_CLASSES } from '@/components/ButtonLink';
import ErrorScreen from '@/components/ErrorScreen';
import metaData from '@/data/metadata.json';
import { useEffect } from 'react';
import './globals.css';

// Replaces the root layout when it fails, so it brings its own <html>, <body>, and stylesheet.
// ponytail: no next/font here; the display and text stacks fall back to the system sans on this rare path.
export default function GlobalError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const { code, message, action } = metaData.errors.error;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <head>
        <title>{`${code} · ${metaData.home.title}`}</title>
      </head>
      <body>
        <ErrorScreen code={code} message={message}>
          <button onClick={retry} className={BUTTON_CLASSES}>
            {action}
          </button>
        </ErrorScreen>
      </body>
    </html>
  );
}
