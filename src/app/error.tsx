'use client';

import { BUTTON_CLASSES } from '@/components/ButtonLink';
import ErrorScreen from '@/components/ErrorScreen';
import metaData from '@/data/metadata.json';
import { useEffect } from 'react';

export default function Error({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  const { code, message, action } = metaData.errors.error;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorScreen code={code} message={message}>
      <button onClick={retry} className={BUTTON_CLASSES}>
        {action}
      </button>
    </ErrorScreen>
  );
}
