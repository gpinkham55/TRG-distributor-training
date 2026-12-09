# TRG Distributor Training: context for Claude Code

Four-week training course for Montgomery Rubber & Gasket (MR&G) employees (industrial rubber, hose, and gasket). It is the Level 1 Foundations certification of TRG University 2.0. Decided 2026-12-09: the course becomes fully MR&G-specific; existing modules are still generic TRG until MR&G source material is worked in. Owner: Greg. Repo is public.

## Stack
- Astro 4 static site, built and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. Pages source must be set to "GitHub Actions".
- Supabase (free tier) for sign-in, progress, quizzes, and sign-offs. Settings live in `site.config.json` (URL and the public anon key only; never the service_role key).
- Custom domain trgtraining.com. Until `public/CNAME` exists the site builds for `gpinkham55.github.io/TRG-distributor-training/`. When the domain is live, add `public/CNAME` containing `trgtraining.com` and the build switches to the root path.
- `.github/workflows/keepalive.yml` pings Supabase every 3 days so the free project does not pause.

## Content
- One file per module in `src/content/modules/<slug>.md`. Frontmatter: number, title, week, minutes, signoff, status (draft or published), summary, and the governance fields version, last_reviewed (YYYY-MM-DD), owner (a role, default Training Administrator), review_cycle_months (default 12). Raise the version and last_reviewed when a module's content changes.
- The outline is `src/data/syllabus.ts`; module slugs there must match the content file names and the `modules` rows in `supabase/schema.sql`.
- Callouts: a blockquote starting with 💡, ⚠️, or 📌 becomes a styled box. A paragraph `[IMAGE EXAMPLE: ...]` becomes an image placeholder, or the picture `public/img/modules/<slug>-<n>.jpg|png|webp` when that file is in the repo (n counts placeholders in the module from 1). `public/img/modules/README.md` lists every slot; regenerate it when placeholders change. All handled in `src/lib/callouts.mjs`.
- Quizzes: no test-out. Each module quiz is 10 questions, 80% to pass, 3 tries. Scenario questions (codes `Mxx-S1`, `Mxx-S2`, ...) appear on every attempt; the rest are drawn from the module's 25-question pool. Final exam: 48 questions, 85%, 2 tries.
- Answer keys never go in this repo or the browser. Quiz answers live in the `question_keys` table, which has no read policy. `start_attempt()` draws the questions on the server and returns them; `grade_attempt()` grades that stored draw. The browser has no direct read access to `questions`. A try is used when an attempt is graded; an open attempt shows the same questions after a reload. The final exam opens after every module quiz is passed.

## Content rules
- Professional textbook tone, plain English. No em dashes. Avoid: "because", "matters", "while" as a contrast, "exists/existing", times of day and days of the week, "naming/named".
- No real rates, costs, or margins. Pricing examples use placeholders only (material markup ×3.00, shop rate $150/hr).
- No employee names. No lot, serial, or heat traceability.
- Call the test system "the P21Play System" (heading form: "P21Play System").
- Safety: safety glasses when cutting or operating equipment; follow your branch's rules.
- All 16 modules are published. The site shows no draft labels; new modules get Greg's review in a Claude Doc first.
- Never describe something by what it is not ("X, not Y", "X instead of Y", "X rather than Y"). Say what it is.
- Leave out location phrases the reader already understands: "at the desk", "at the sales desk", "at the branch", "on the shop floor", "the call".
- Made-up customer for examples: "Southeastern Paper Mill". Mark made-up callers as practice callers.
- Units of measure: EA, SI, and SF are the most common across TRG. BX is not used company-wide.
- P21 image prompts: highlight what shows on the window's main screen, and highlight the tabs that hold the rest. Blur names, credit, costs, and sales figures in real screenshots. P21Play System screenshots are still to come.

## Communication tone and style
- No flowery, abstract, poetic, or marketing-style summaries. Use direct, operational, practical language focused on doing the job right and preventing errors.
- Write from a frontline operational perspective, speaking directly to a branch or shop employee. Focus on task accuracy, handoffs between roles, and what a mistake does to every step after it. Do not romanticize processes or describe idealized smooth outcomes.
- Use clear, straightforward imperative sentences.
- Incorrect: "A complete order becomes a clean pick, a correct build, an on-time delivery, and an invoice the customer pays without a call."
- Correct: "Every step depends on the one before it being done right. A mistake in one step makes each step after more difficult and prone to subsequent errors. Do the job right every step of the way."
- Incorrect: "Excellence ensures operational harmony." Correct: "Do the job right every step of the way."

## TRG University 2.0
- Build on this Astro + Supabase site (no Next.js rewrite). TRG-Academy repo stays unused for now. No AI tutor until after Phase 3.
- 18 competencies (T1 to T11, C1 to C6, P1 to P3) in 6 groups; dashboards show the 6 group scores first. Each module maps to one primary competency (weight 1) and up to three secondary ones (weight 0.5) in `module_competencies`. `competency_scores()` computes scores from the best graded module quiz. Bands: 90+ Expert, 80+ Proficient, 70+ Developing, below 70 Needs Improvement.
- Practical sign-offs in Phase 1: Modules 7 (thread ID), 9 (crimp check), and 12 (cut to print), seeded in `skills`. Safety is scored like the other competencies, with no separate gate.
- Database roles stay trainee, instructor, admin. The site shows instructor as Supervisor and admin as Training Administrator.
- Supervisor Dashboard (`/team`): staff only. Admins see every trainee and assign supervisors; a supervisor sees trainees assigned in `assignments`. Shows 6 group scores, an At-risk flag (7 days idle, or out of tries on a quiz, or a failed final try), the 18 competencies, profile fields, and the sign-off button. Data comes from `team_members()` and `team_competency_scores()`.
- Foundations certificate: every module quiz passed, module quiz average at or above `certifications.min_quiz_avg` (85), final exam at or above `min_final` (85), every practical sign-off, then supervisor approval with `approve_foundations()` (team members only, once). Status from `foundations_status()` and `team_foundations_status()`. Printable page at `/certificate` (`?u=<id>` for staff).

## Database
- `supabase/schema.sql` is re-runnable. Run it in the Supabase SQL Editor after any change.
- Progress is tracked per module in `module_progress`. Only `grade_attempt()` writes it; trainees have read access only.
- Roles: trainee (default on sign-up), instructor, admin. Signing up never grants admin. Promote with the SQL at the bottom of schema.sql after the person has registered.
- After a schema change that the pages depend on, run schema.sql first, then merge the site change right after.

## Build
- `npm install`, then `npm run dev` to preview or `npm run build` to check.
