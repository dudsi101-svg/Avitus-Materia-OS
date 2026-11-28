# Regenesis — technical recovery evidence (2026-11-28)

**Owner lane:** Claude — technical recovery (`claude/regenesis-technical-recovery`, draft PR)
**Base:** `origin/main` = `c36650058e787946f4579f81e77b36c6fdfe16d0` (PR #41, 2026-10-01)
**Window:** 2026-11-28 00:11–00:27 UTC
**Mode:** read-only against production. No deploy, merge, migration, reset, DNS, secret or form submission.
**Companion:** GPT audit `docs/REGENESIS_AUDIT_2026-11-28.md` (PR #42). This lane deliberately does **not** edit `docs/WORK_BOARD.md` (see §9).

Status legend: **VERIFIED** (observed now, this session) · **HISTORICAL** (recorded evidence, not re-observed) · **UNKNOWN** (no access) · **FAILED** (observed broken).

If this work is successful, the observable improvement will be: the team stops reasoning from documentation and acts on a ranked list of verified production defects, starting with the ones that block revenue or expose the public site.

---

## 1. Executive summary

| # | Finding | Status | Severity |
|---|---|---|---|
| F1 | Public web runs `next@15.5.26`; `pnpm audit` reports a **critical** unauthenticated RCE in Image Optimization (fixed ≥15.5.28) plus ISR cache-poisoning advisories. `/_next/image` is live in production. | VERIFIED | **P0** |
| F2 | Production `/kreator` serves the `ConfiguratorLite` demo, not the catalog configurator — ~2 months after PR #41. The API side is healthy, so the web→API catalog call fails at runtime. | FAILED | **P0** (conversion) |
| F3 | The deploy gate `Verify configurator capability` **cannot pass**: its demo marker `Ustalmy punkt startowy` occurs in both the real and the Lite configurator. Every main deploy since 2026-09-30 is red regardless of real state. | VERIFIED (reproduced locally) | **P0** (lost signal) |
| F4 | `/kontakt` inquiry uses the same env pair (`AVITUS_API_URL` + `PUBLIC_INQUIRY_API_KEY`) as F2. Whether leads are currently accepted is **unproven**. | UNKNOWN | **P0** until disproven |
| F5 | Production has no operator login: every non-public API route returns 401 `External identity adapter is not configured yet.` Fail-closed works; the Sprint 1–9 back-office is unusable in production. Admin app is not deployed. | VERIFIED | P1 |
| F6 | All hero/realization images are hotlinked from legacy `stolarnia-drakkar.pl`; public e-mail is `biuro@stolarnia-drakkar.pl`. | VERIFIED | P1 |
| F7 | Backup inventory, restore test and alert delivery: no evidence. | UNKNOWN | P1 |
| F8 | SEO/legal hygiene: `robots.txt`, `sitemap.xml`, favicon 404; apex and `www` both 200 (no canonical/redirect); no `og:image`; no JSON-LD; no privacy-policy page although the site collects personal data. | VERIFIED | P2 (privacy page: P1, owner/legal) |
| F9 | Local CI reproduction on `main`: lint, typecheck, 89 tests, build, migrations 0000–0011 on clean Postgres 17 — **all pass**. | VERIFIED | — |
| F10 | Valuable unmerged work: `claude/gallant-bardeen-5rkqfd` (2026-11-14, website audit + Stage 1 plan, no PR). Its live findings A1–A9 are re-confirmed by F2, F6, F8. | VERIFIED | — |

---

## 2. Release provenance — what actually runs

| App | Running commit (evidence) | Status | Notes |
|---|---|---|---|
| Web `avitus-materia-web` | `c366500` — tag `deployed-web`; run 36870473760 steps *Deploy web*, *Verify public web*, *Record deployed web commit* = success | HISTORICAL (strong) | Same run then **failed** at *Verify configurator capability* (F3). `main` has 0 commits beyond the tag. |
| API `avitus-materia-api` | `18b10a9` — tag `deployed-api`; run 36611978132 success (2026-09-29) | HISTORICAL (strong) | `main` is 13 commits ahead, but **no** file under `apps/api/`, `modules/`, `packages/` changed → API code in production = `main`. |
| Database schema | migrations 0000–0011; directory identical between `deployed-api` and `main` | HISTORICAL | Applied by `release_command` in run 36611978132. Not queried now. |
| Fly image digests, machine versions, secret names, MPG backups | — | **UNKNOWN** | No `flyctl` token in this session; GitHub job logs need authentication (session `gh` token is invalid). |

Deploy history (Deploy Fly Production, newest first): 46086556554 skipped (PR branch) · **36870473760 failure** (c366500) · 36722264442 failure · 36721103879 failure · 36611978132 success. The three failures all failed only at the configurator verification step; two of them had no deployable change.

Edge: `server: Fly/9bb2ac9a88 (2026-11-23)` (proxy version only, not app provenance).

## 3. Live production probes (read-only GET)

| Probe | Result | Status |
|---|---|---|
| `https://avitus-materia.com/`, `www.`, `/kreator`, `/kolekcje`, `/realizacje`, `/o-nas`, `/kontakt`, `/dla-firm` | 200 | VERIFIED |
| `/robots.txt`, `/sitemap.xml`, `/favicon.ico` | 404 | VERIFIED |
| `https://api.avitus-materia.com/ready`, `avitus-materia-api.fly.dev/ready`, `/health` | 200 `ready` / `ok` | VERIFIED |
| `GET /public/configurator/products` without key | 401 `Invalid public website credential.` | VERIFIED (fail-closed) |
| `GET /leads`, `/customers`, `/opportunities`, `/configuration-requests`, `/catalog/products` | 401 external identity not configured | VERIFIED |
| `GET /leads` with spoofed `x-avitus-user-id` / `x-avitus-organization-id` | 401 (dev headers ignored in `AUTH_MODE=external`) | VERIFIED |
| `verifyPage()` from `scripts/verify-public-configurator.cjs` on apex, `www`, `avitus-materia-web.fly.dev` | `status 200, form:false, demo:true` — no `amRequestForm` in HTML | FAILED (F2) |
| `/kreator` headers | `x-nextjs-cache: HIT`, `x-nextjs-prerender: 1`, `s-maxage=300` | VERIFIED |
| `/_next/image?url=%2Fnope.png&w=64&q=75` | 400 "isn't a valid image" → optimizer active | VERIFIED (F1 exposure) |
| Latency, 5× each | mostly 0.2–0.8 s; outliers 2.6–3.9 s; one 10 s timeout on apex | VERIFIED; cause UNKNOWN (may be this session's proxy) |

## 4. Configurator diagnosis (F2 + F3)

**Local reproduction** (seeded DB, API `dist/main.js`, web `next start`, same code as production):

1. Right after `pnpm build`: `/kreator` = Lite (build-time prerender had no API).
2. At 00:22 UTC the ISR entry became `STALE`; at 00:22:40 the page re-rendered with the real configurator (`form:true`); telemetry `{"event":"web.catalog","reason":"available","products":3}`.
3. The verifier still reported `demo:true` → `ok:false`.

**Root cause of F3 (VERIFIED):** the marker `'Ustalmy punkt startowy'` exists in `apps/web/src/components/configurator.tsx:364` **and** `configurator-lite.tsx:23`. The check `ok = 200 && form && !demo` is therefore unsatisfiable.

**F2 conclusion:** the code path works when web can reach the API with the key. In production the page stays Lite after two months of ISR revalidation, so the runtime fetch fails every time. Candidate reasons, in order of likelihood. Not distinguishable without logs:

| Reason (telemetry code) | Would also break `/kontakt` inquiry? |
|---|---|
| `configuration_missing`: `PUBLIC_INQUIRY_API_KEY` secret absent on web app | yes → web 503 |
| `upstream_http` 401: key value differs between web and API | yes → web 502 |
| `network_failure`: `.internal` DNS/route (`ENOTFOUND`/`TIMEOUT`) | yes → web 504 |
| `empty_catalog`: no configurable products in prod org | no |

The safe telemetry already exists: deploy run 36870473760 printed redacted `web.catalog` records from `flyctl logs`. **Cheapest next diagnostic:** someone with repo access reads that job log (step 15), or runs `flyctl logs --no-tail -a avitus-materia-web | grep web.catalog` and `flyctl secrets list -a avitus-materia-web` (names and digests only). Zero writes.

Not done: a synthetic POST to `/api/configurator-request` with an invalid `productId` would separate 503/502/504/400 (forwarded) without creating a lead. **But** `PublicConfiguratorController.create` calls `intakeBudget.consume()` *before* validation, so it would write a budget row in production. It needs owner approval.

## 5. Local environment and CI reproduction (F9)

Environment: cloud workspace, Node 22, pnpm 10.17.1 (corepack), Postgres 17-alpine in Docker, CI env from `.github/workflows/ci.yml`. The owner's `C:\Avitus` was not accessible from this session (not connected), so a Windows dev setup is **UNKNOWN**.

| Step | Result |
|---|---|
| `verify-deployment-safety.mjs`, node script tests, python unit test | pass |
| `pnpm install --frozen-lockfile` | pass |
| `fly-codespaces-smoke-test.sh` | pass |
| `pnpm db:migrate` (0000–0011, clean DB) + `db:seed:dev` | pass |
| `pnpm lint` (boundaries + coordination) | pass |
| `pnpm typecheck` | pass (49 s) |
| `pnpm test` | pass — 89 tests / 27 files (api 26, database 12, web 13, iam 9, acquisition 9, others) |
| `pnpm build` | pass (36 s) |
| `pnpm format:check` (not a CI gate) | **fail** — 142 files unformatted |

Observations: `modules/catalog`, `modules/audit` and `modules/events` contain no tests. `apps/*/tsconfig.tsbuildinfo` are tracked in git, so every build leaves the tree dirty.

## 6. Security and dependencies (F1)

`pnpm audit --prod`: 18 advisories (1 critical, 9 high, 8 moderate). Lockfile versions: `next@15.5.26` (shared by `apps/web` and `apps/admin`), `drizzle-orm@0.44.7`.

| Package | Severity | Fixed in | Exposure |
|---|---|---|---|
| next | critical (Image Optimization RCE), high (Server Actions DoS), moderate (ISR cache poisoning ×2, response injection, cookie exposure, SVG bypass) | ≥15.5.29 covers all listed | **public web, live** |
| drizzle-orm | high (SQL identifier escaping) | ≥0.45.2 | API; exploitability depends on dynamic identifiers — not assessed |
| zod, body-parser, multer, qs | high/moderate DoS | see audit | API public endpoints |
| postcss, sharp, source-map-js | high/moderate | see audit | build-time / image pipeline |

Deploy target detection (`deploy-fly.yml`) omits `packages/shared/`, although both Dockerfiles `COPY . .`. A change there would not trigger a deploy (NEXT_ACTION item 4, still open).

## 7. Public website state (F6, F8)

Re-verified at 00:20 UTC: 7 distinct image URLs on `/` are from `stolarnia-drakkar.pl/wp-content/uploads/2026/03/...` (all 200, 25–292 KB JPEG, delivered as CSS `background-image`: no `alt`, no responsive sizes, no lazy loading). The contact e-mail is `biuro@stolarnia-drakkar.pl`. The title and meta description are good. There is no canonical, no `og:image`, `twitter:card=summary`, 0 JSON-LD blocks, and no privacy page in the navigation. Navigation: `/`, `/dla-firm`, `/kolekcje`, `/kontakt`, `/kreator`, `/o-nas`, `/realizacje`. Visual quality was not re-audited in a browser this session; the 2026-11-14 audit (A10) recorded a coherent design with no mobile overflow (HISTORICAL).

## 8. Independent review of GPT findings (PR #42)

| GPT statement | Verdict | Evidence |
|---|---|---|
| Latest commit c366500, deployment outcome unverified | **Resolved:** web deployed (tag + steps 7–9 green); run failed only on the verifier, which is broken (F3) and also detects a real fallback (F2) | §2, §4 |
| README/PROJECT_STATE say Sprints 0–9; CLAUDE_HANDOFF says 0–3; NEXT_ACTION/PROJECT_STATE dated 2026-09-29 | **Confirmed** (`CLAUDE_HANDOFF` "_Updated 2026-09-26_", Sprints 0–3) | file headers |
| WORK_BOARD claims Codex lane; no open PRs | **Confirmed.** PR #41 merged; the only open PR is #42. The Codex row is stale. | GitHub API |
| Website/kreator/API unreachable from GPT tool, "not evidence of outage" | **Correct caution; now measured:** site and API up, kreator in fallback | §3 |
| Login, workshop/cost loop incomplete; backup/alert/tenant/intake open | **Confirmed** for login (F5) and backup/alert (F7, unknown). Tenant invariants beyond membership not re-tested. | §3 |
| (omission) unmerged branches | **Gap:** GPT did not list `claude/gallant-bardeen-5rkqfd` (§10) | git |
| (omission) dependency risk | **Gap:** critical Next advisory not in GPT checkpoint | §6 |
| WORK_BOARD row "draft pending" | Minor: PR #42 is open as draft | GitHub API |

GPT branch CI run 46086427317 passed.

## 9. Coordination notes

- R1 asks for the claim in `docs/WORK_BOARD.md`, but that file is part of PR #42 and the owner instructed not to modify it without GPT agreement. **Claim recorded here and in the PR description instead.** Proposal for GPT: add the row below when #42 merges.

  | Regenesis technical recovery | Claude | `claude/regenesis-technical-recovery` | draft PR | docs/REGENESIS_TECHNICAL_EVIDENCE.md only | evidence delivered; no code |
- No migration, DD or sprint number reserved or needed.
- The stale Codex lane and the never-PR'd `claude/gallant-bardeen-5rkqfd` claim should be closed or revived on the board (R6).

## 10. Unmerged work inventory

20 remote branches have commits not on `main`. Most are pre-squash histories of merged PRs (#1–#41) and carry no new content. With content:

| Branch | Content | Recommendation |
|---|---|---|
| `claude/gallant-bardeen-5rkqfd` (2026-11-14) | `docs/WEBSITE_STAGE_1.md`: live audit A1–A10, Stage 1 plan, owner questions Q1–Q5 | **Revive** as a docs PR after #42 (it edits WORK_BOARD too) |
| `claude/avitus-msteria-project-ht9hxm` | 1 test-isolation tweak in `public-configurator.e2e.test.ts` | Low value; main tests already pass; close |
| `sprint-3/customer-identity` (PR #5 closed) | superseded by PR #17 | Delete after owner OK |
| `writer/state-sync-sprint7-plan` (PRs #24/#25 closed) | placeholders | Delete after owner OK |
| Other `deploy/*`, `sprint-*`, `fix/*`, `ops/*`, `feat/*` | landed via squash | Candidates for cleanup (owner decision; branch deletion is irreversible) |

## 11. Recommended order of actions

Each item is small, reversible and verifiable. None was executed in this lane.

1. **P0 — Patch Next.js** to ≥15.5.29 in `apps/web` + `apps/admin` (`pnpm install`, full CI, normal pipeline deploy after human merge). Interim if the upgrade slips: `images: { unoptimized: true }` in `apps/web/next.config.ts` (site does not use `next/image`). *Verify:* `pnpm audit` has no critical; `/_next/image` behaviour checked post-deploy.
2. **P0 — Read existing telemetry** for F2/F4 (job log of run 36870473760 step 15, or `flyctl logs`/`secrets list`). Zero writes. The result picks the fix: set the secret, align the key, or fix the private route.
3. **P0 — Fix the gate (F3):** add an explicit marker, e.g. `data-configurator="catalog"` / `data-configurator="lite"`, and assert it in `verify-public-configurator.cjs` plus its test. It also stops docs-only merges from producing red deploys. *Verify:* local reproduction from §4 turns `ok:true` after ISR refresh.
4. **P0 — Prove lead intake** with one owner-approved synthetic submission (tagged test lead, deleted or flagged per policy), or approve the invalid-`productId` probe, which writes one budget row.
5. **P1 — Self-host media** (resolves F6/A1). Needs the photos (owner Q2) and the new e-mail (Q1).
6. **P1 — Backup/restore + alert proof** (F7) with existing Fly access: `fly mpg` backup inventory, isolated restore drill.
7. **P1 — Operator identity** (F5): IdP decision is the owner's. It unblocks every back-office sprint.
8. **P2 —** robots/sitemap/canonical/`www→apex`/OG/JSON-LD; privacy page (owner/legal); `packages/shared/` in deploy detection; remaining advisories (drizzle first); untrack `tsbuildinfo`; decide on Prettier adoption; docs reconciliation (GPT lane).

## 12. Limits of this evidence

- No Fly API access: image digests, machine state, secrets, MPG backups and web logs were not observed.
- No authenticated GitHub API: job logs not read. Run/job metadata is public and was used.
- No browser rendering of production this session; HTML-level checks only.
- Latency outliers may come from this session's egress proxy.
- Advisory data reflects the npm registry at audit time (2026-11-28).

## 13. Reproduction commands

```bash
git fetch --force origin 'refs/tags/*:refs/tags/*'
git log -1 deployed-web; git log -1 deployed-api
git diff --name-only deployed-api origin/main | grep -E '^(apps/api|modules|packages)/'   # empty
curl -s https://api.github.com/repos/dudsi101-svg/Avitus-Materia-OS/actions/runs/36870473760/jobs
node -e "require('./scripts/verify-public-configurator.cjs').verifyPage('https://avitus-materia.com/kreator',fetch,console.log)"
curl -sI https://avitus-materia.com/kreator | grep -i x-nextjs
grep -rn "Ustalmy punkt startowy" apps/web/src
pnpm audit --prod
# Local CI: ci.yml env + postgres:17-alpine, then
pnpm install --frozen-lockfile && pnpm db:migrate && pnpm db:seed:dev && pnpm lint && pnpm typecheck && pnpm test && pnpm build
```
