// Competency bands from the TRG University 2.0 framework.
export type Score = { code: string; group_code: string; score: number | null };
export type Group = { code: string; title: string; sort: number };

export function rating(score: number | null | undefined): string {
  if (score === null || score === undefined) return 'Not yet trained';
  if (score >= 90) return 'Expert';
  if (score >= 80) return 'Proficient';
  if (score >= 70) return 'Developing';
  return 'Needs Improvement';
}

// CSS class for a rating badge.
export function bandClass(score: number | null | undefined): string {
  if (score === null || score === undefined) return 'band-none';
  if (score >= 80) return 'band-ok';
  if (score >= 70) return 'band-mid';
  return 'band-low';
}

// A group score is the average of the scored competencies in the group.
// A group with no scored competency has no score.
export function groupScores(scores: Score[], groups: Group[]): Map<string, number | null> {
  const out = new Map<string, number | null>();
  for (const g of groups) {
    const vals = scores.filter((s) => s.group_code === g.code && s.score !== null).map((s) => Number(s.score));
    out.set(g.code, vals.length ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10 : null);
  }
  return out;
}

export function badge(score: number | null | undefined): string {
  const label = score === null || score === undefined ? 'Not yet trained' : `${score}% ${rating(score)}`;
  return `<span class="band ${bandClass(score)}">${label}</span>`;
}
