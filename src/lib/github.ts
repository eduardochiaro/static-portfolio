import { readFile } from 'node:fs/promises';
import path from 'node:path';

type ContributionDay = {
  date: string;
  count: number;
};

export type Contributions = {
  total: number;
  /** Weeks, oldest first; each week is up to 7 days (Sun→Sat). */
  weeks: ContributionDay[][];
};

/**
 * The calendar baked into the HTML at build time, read from what scripts/contributions.mjs (prebuild) left in public/.
 * Missing file (no GITHUB_TOKEN, API down) → null and the section is skipped.
 */
export async function getContributions(): Promise<Contributions | null> {
  try {
    return JSON.parse(await readFile(path.join(process.cwd(), 'public/contributions.json'), 'utf8'));
  } catch {
    return null;
  }
}
