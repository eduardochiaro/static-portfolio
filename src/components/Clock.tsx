'use client';

import { useEffect, useState } from 'react';

type ClockProps = {
  readonly place: string;
  readonly timeZone: string;
};

// Local time where I am. Empty until hydration: a static export has no "now" to render at build.
export default function Clock({ place, timeZone }: ClockProps) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [timeZone]);

  return (
    <span className="flex items-center gap-2.5">
      <span className="bg-accent size-2" aria-hidden="true" />
      <span>
        {place}
        {time && ` · ${time}`}
      </span>
    </span>
  );
}
