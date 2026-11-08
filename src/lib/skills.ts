import type { SkillType } from '@/components/Skills';

const ORDER = ['expert', 'advanced', 'intermediate', 'beginner'];

/** Skills grouped by level, strongest first, names sorted within each level. */
export function byLevel(skills: readonly SkillType[]): [level: string, names: string[]][] {
  const groups = new Map<string, string[]>();
  for (const skill of skills) {
    const level = skill.level.toLowerCase();
    groups.set(level, [...(groups.get(level) ?? []), skill.name]);
  }
  const rank = (level: string) => (ORDER.includes(level) ? ORDER.indexOf(level) : ORDER.length);
  return [...groups]
    .sort(([a], [b]) => rank(a) - rank(b))
    .map(([level, names]) => [level, names.sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }))]);
}
