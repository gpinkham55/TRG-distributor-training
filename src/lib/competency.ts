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

// Foundations certificate requirements. Pass marks come from the certifications table.
export type Foundations = {
  modules_total: number; modules_passed: number; quiz_avg: number | null; final_best: number | null;
  signoffs_total: number; signoffs_done: number; ready: boolean; approved_at: string | null; approved_by: string | null;
};
export function foundationsChecklist(f: Foundations, minAvg = 85, minFinal = 85): string {
  const item = (ok: boolean, text: string) => `<li class="${ok ? 'req-ok' : 'req-no'}">${ok ? '✓' : '○'} ${text}</li>`;
  return `<ul class="reqs">${[
    item(f.modules_total > 0 && f.modules_passed === f.modules_total, `Pass every module quiz (${f.modules_passed} of ${f.modules_total})`),
    item((f.quiz_avg ?? 0) >= minAvg, `Module quiz average ${minAvg}% or higher (now ${f.quiz_avg ?? 0}%)`),
    item((f.final_best ?? 0) >= minFinal, `Pass the final exam at ${minFinal}% or higher${f.final_best ? ` (best ${f.final_best}%)` : ''}`),
    item(f.signoffs_done >= f.signoffs_total, `Practical sign-offs (${f.signoffs_done} of ${f.signoffs_total})`),
    item(!!f.approved_at, f.approved_at ? `Supervisor approval (${new Date(f.approved_at).toLocaleDateString()}${f.approved_by ? ', ' + f.approved_by : ''})` : 'Supervisor approval'),
  ].join('')}</ul>`;
}
