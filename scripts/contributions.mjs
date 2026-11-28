#!/usr/bin/env node
// Fetches the GitHub contribution calendar for the last year and writes it as JSON for the /resume graph.
//
//   build:  `npm run contributions` (runs as prebuild) → public/contributions.json → copied into out/
//   server: run weekly from cron straight into the deployed site, no rebuild needed:
//           0 6 * * 1  GITHUB_TOKEN=ghp_… node /path/to/contributions.mjs /var/www/site/contributions.json eduardochiaro
//
// Node 18+, no dependencies. GITHUB_TOKEN is a classic PAT with no scopes.
// The login defaults to personalInfo.github in src/data/resume.json when that file is around.
// On any failure it exits non-zero and leaves the existing file untouched.
import { readFile, rename, writeFile } from 'node:fs/promises';

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
  }
}`;

function fail(message) {
  console.error(`[contributions] ${message}`);
  process.exit(1);
}

const [out, loginArg] = process.argv.slice(2);
const token = process.env.GITHUB_TOKEN;
if (!out) fail('usage: contributions.mjs <out.json> [login]');
if (!token) fail('GITHUB_TOKEN is not set');

let login = loginArg;
if (!login) {
  try {
    const resume = JSON.parse(await readFile(new URL('../src/data/resume.json', import.meta.url), 'utf8'));
    login = resume.personalInfo.github.split('/').pop();
  } catch {
    fail('no login given and src/data/resume.json is not readable');
  }
}

const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'contributions-script' },
  body: JSON.stringify({ query: QUERY, variables: { login } }),
}).catch((error) => fail(error.message));
if (!res.ok) fail(`GitHub API ${res.status}`);

const json = await res.json();
const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar;
if (!calendar) fail(json?.errors?.[0]?.message ?? 'no calendar in response');

const data = {
  total: calendar.totalContributions,
  weeks: calendar.weeks.map((week) => week.contributionDays.map((day) => ({ date: day.date, count: day.contributionCount }))),
};

// Write then rename, so the web server never serves a half-written file.
await writeFile(`${out}.tmp`, JSON.stringify(data));
await rename(`${out}.tmp`, out);
console.log(`[contributions] ${data.total} contributions → ${out}`);
