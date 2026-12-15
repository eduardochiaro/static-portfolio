import ButtonLink from '@/components/ButtonLink';
import ErrorScreen from '@/components/ErrorScreen';
import metaData from '@/data/metadata.json';
import type { Metadata } from 'next';

// Same "Name - Page" shape as the other pages' titles, so a 404 tab says what it is
export const metadata: Metadata = {
  title: `${metaData.home.title} - ${metaData.errors.notFound.title}`,
};

export default function NotFound() {
  const { code, message, action } = metaData.errors.notFound;

  return (
    <ErrorScreen code={code} message={message}>
      <ButtonLink href="/">{action}</ButtonLink>
    </ErrorScreen>
  );
}
