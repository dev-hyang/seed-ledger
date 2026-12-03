# 稻种账本 seed-ledger (Rice Seed Ledger) · Project rules (English copy)

> English translation of the maintainer's Chinese `CLAUDE.md`. That Chinese file is the maintainer's local source of truth and is git-ignored (not in this repo); if the two differ, the Chinese one wins. Claude Code auto-loads only a file named `CLAUDE.md`, so to use these rules with Claude, copy or rename this file to `CLAUDE.md` locally (or import it from your own `CLAUDE.md`).

This English copy is committed to the repo. Broader cross-app rules live one level up in `homeworks/CLAUDE.md` / `CLAUDE.en.md` (local files of the maintainer; the `homeworks/` folder is not a git repository).

## Version number and release notes
- Version format `YYYY-MM-DD.N`: **N is the Nth release of that day and restarts at 1 each new day**; a second release on the same day is +1.
- Never edit the version by hand: run `node scripts/bump-version.mjs`. It computes the next version and replaces the old one in `js/config.js`, `index.html` and `sw.js` together.
- **Commit subject starts with the version**: every release commit (one that bumps the version) is titled `v2026-12-03.30 one line on what changed`; when one version is split into several commits, write `v2026-12-03.30 #1 …`, `v2026-12-03.30 #2 …` (#n = the nth commit of that version). The version in the subject must match what `bump-version` produced. Commits that do not bump the version (docs, CLAUDE.md only) use a `docs: …` / `chore: …` prefix instead, with no version.
- Every version bump needs a release-note entry with the **same version number** at the top of `js/data/releases.js` (a title + 1–4 bullets, in Chinese and English, written for family members, no technical terms; k = new feature / better = improvement / fix = bug fix).
- `npm run check:dist` checks both that `dist/` is up to date and the version rules (same-day numbers are consecutive, a new day starts at 1, the top release note = the current version). It must pass before every push.

## Before every push
1. `node scripts/bump-version.mjs` → write the release note → `npm run build` → `npm run check:dist` → `npm test`, and run `node --check` on every JS file you changed.
2. If you changed or added a page: look at it at about 390px (mobile) and about 1280px (laptop) — consistent spacing, sizes and alignment; nothing overflowing or overlapping; tap targets ≥ 44px; for forms, measure the whole form (controls the same height, none wider than its column).
3. From the `homeworks` root run `node check-shared.mjs` (every copy of a shared file must match; this script sits in the local root folder, not in the repo).
4. Commit and push source, `dist/` and `index.html` together; confirm the remote has no new commits first, and never commit another session's half-finished work.

## Other conventions
- Stay modular: keep each file under 300 lines, splitting into separate components / hooks / utilities when it grows; keep functions to 30–50 lines.
- Database: put migration SQL in `baby-log/supabase/migrations/` (the four sister apps share one database), named `NNN_seed-ledger_<what>.sql`, continuing that folder's single numbering; the consolidated script is `baby-log/supabase/schema.sql`. **The user runs the SQL themselves.** A new table must be wired into backup / restore.
- Background refreshes (sync, timers) must not wipe form input the user has not saved yet.
- The page loads the bundled `dist/`; if you forget `npm run build`, production keeps running the old code.
