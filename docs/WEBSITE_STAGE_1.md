# Website Stage 1 — avitus-materia.com as information + marketing source

**Owner lane:** Claude (`claude/gallant-bardeen-5rkqfd`)
**Started:** 2026-11-14
**Context:** The owner confirmed that the Drakkar workshop brand is being fully rebranded to Avitus Materia. The website is delivered in stages:
1. **Stage 1 (this document):** the website as the trustworthy information and marketing source of the brand.
2. Later stages: the website is joined with Avitus Materia OS into a management + sales system (configurator, quotes, customer portal).

The owner granted a working mandate on 2026-11-14: Claude plans the stages, records them in `docs/`, works "build first, then show" (preview + screenshots), and challenges positioning that does not serve sales. Public prices, legal commitments (terms, warranty), DNS/e-mail changes and any spending remain owner decisions.

## Live audit — 2026-11-14 (read-only)

Hosting: `avitus-materia.com` and `www.avitus-materia.com` are served by the Fly.io web app (`server: Fly`, Next.js prerender), i.e. the code in `apps/web`. `api.avitus-materia.com/ready` returns 200. No separate hosting was found behind the domain.

**2026-11-28 owner note:** "the site is on home.pl". Re-probe the same day still shows `server: Fly` for apex and `www` over HTTPS and HTTP. Working hypothesis: home.pl is the domain registrar/DNS (and probably mail, plus the legacy `stolarnia-drakkar.pl` WordPress), while the website itself is served by Fly. To confirm in the home.pl panel: DNS records of `avitus-materia.com` (A/AAAA or CNAME to Fly) and whether a separate WordPress/site exists there for Avitus. Moving the website to home.pl would change DD-022 and needs a proposed decision.

| # | Finding | Severity | Evidence |
|---|---|---|---|
| A1 | All realization and hero images are hotlinked from the legacy WordPress site `stolarnia-drakkar.pl/wp-content/uploads/...`. If that site is switched off, the new site loses every photo; it also leaks the legacy brand in network requests. | Critical | `apps/web/src/lib/realizations.ts`, `apps/web/src/app/page.tsx:29` |
| A2 | Public contact e-mail is still `biuro@stolarnia-drakkar.pl` (header/footer, home, contact). | High | `site-footer.tsx:31`, `kontakt/page.tsx:31`, `page.tsx:135` |
| A3 | Realization cards carry only placeholder copy ("Prawdziwa realizacja z archiwum pracowni."), no real descriptions, dimensions or materials. The structured inventory in `data/media/realizations.json` (Drive folder source) is not used by the site and its facts are mostly `TO_CONFIRM`. | High | live `/realizacje` text |
| A4 | `/kreator` still renders `ConfiguratorLite` demo ("wersja robocza", no submission). R17 remains open in production after PR #39–#41. | High | live `/kreator` screenshot |
| A5 | `robots.txt` and `sitemap.xml` return 404. | Medium | live probe |
| A6 | No canonical URL; `www` and apex both return 200 (duplicate content) — no redirect. | Medium | live probe |
| A7 | No `og:image`; `twitter:card=summary` only — shared links have no picture. | Medium | page head |
| A8 | No structured data (LocalBusiness / FurnitureStore), no Google Search Console / analytics evidence. | Medium | page head |
| A9 | No privacy policy / cookie information page, though the site collects inquiries (personal data). | High (legal) | navigation |
| A10 | Design direction (ivory / charcoal / bronze, serif display) is implemented and coherent; mobile has no horizontal overflow on audited pages. | OK | screenshots |

The Drive folder referenced by `data/media/realizations.json` (`1kDFHCBQ…`) was not visible through the connected Google Drive account in this session — either a different owner or not shared.

## Stage 1 scope (proposed)

Goal: a site a prospective client can trust and act on, with no dependency on the Drakkar brand or its infrastructure.

### 1A — Independence and hygiene (no owner input needed)
- Self-host realization/hero images in the repo/build (optimized, `next/image`), remove all `stolarnia-drakkar.pl` asset URLs. *Needs the original photos — from the Drive folder or the legacy site.*
- `robots.txt`, `sitemap.xml`, canonical URLs, `www → apex` 301, `metadataBase`, OG image.
- LocalBusiness structured data (name, address, phone — values already public on the site).
- Hide `/kreator` from navigation and the sitemap until it is functional (Stage 2), or present it clearly as a guided inquiry. Decision default: hide; inquiry form on `/kontakt` stays the conversion path.

### 1B — Content (needs owner facts)
- Real realization pages (`/realizacje/[code]`): photos, what/for whom, material, finish, dimensions where known. Only confirmed facts; `TO_CONFIRM` facts are not published.
- Offer clarity: what we make, region, process steps, typical lead time, warranty.
- About page grounded in real people/workshop (owner decides how personal).
- Rebrand note for returning Drakkar clients ("Stolarnia Drakkar is now Avitus Materia") — wording depends on whether the legal entity changes.

### 1C — Trust and legal
- Privacy policy and inquiry-form consent notice (draft by Claude; owner/lawyer approves — not legal advice).
- New contact e-mail on the Avitus domain (owner sets up mailbox/DNS).

### 1D — Migration of the legacy site
- Inventory of `stolarnia-drakkar.pl` URLs → 301 redirects to matching Avitus pages once the old domain points here; keep Google ranking.
- Google Business Profile rename (owner action with prepared checklist).

## Owner inputs still open
| ID | Question | Blocks |
|---|---|---|
| Q1 | New public e-mail address on avitus-materia.com (does the mailbox exist?) | A2 |
| Q2 | Access to original photos (share Drive folder `1kDFHCBQ…` with the connected account, or a new folder) | A1, A3 |
| Q3 | Does the legal entity/company name/NIP change, or only the brand? | 1B rebrand note, 1C |
| Q4 | Who controls `stolarnia-drakkar.pl` (domain + WordPress hosting) and how long it stays online | A1 urgency, 1D |
| Q5 | Analytics: GA4 or privacy-friendly (Plausible/Umami)? Search Console owner | A8 |

## Network note
This session's cloud environment `avitus-materia-os` allows only `avitus-materia.com`, `www.` and `api.`. `stolarnia-drakkar.pl` is blocked, so legacy images cannot be fetched from here until the host is allowed.

## Owner decisions applied (2026-11-28)
Source: `docs/REGENESIS_OWNER_DECISIONS_2026-11-28.md` (GPT branch `gpt/regenesis-2026-11-28`). Brand-only rebrand (same legal entity/NIP). Target mailbox `biuro@avitus-materia.com` is unverified → the legacy mailbox stays public until delivery is tested. Claude may merge/deploy website-only changes after tests + green CI, with rollback readiness and post-deploy smoke checks. No DNS, mail, infrastructure, legal copy, public prices or spending.

## Release 1A-1 — SEO hygiene and demo configurator out of the funnel
Scope: `apps/web` only (deploy workflow then redeploys web only; API untouched).
- `robots.txt`, `sitemap.xml` (indexable pages only; `/api/` and `/kreator` disallowed).
- Canonical URL per page, `metadataBase`, generated brand OG image (`/opengraph-image`), `summary_large_image`.
- `www.avitus-materia.com` → `https://avitus-materia.com` 308 in `next.config.ts` (host-matched; Fly health check on internal host unaffected; no DNS change).
- LocalBusiness JSON-LD from already-public facts (brand name, phone, address). No NIP/legal name.
- `/kreator` removed from header/footer; `noindex`. Page still reachable. Realization/collection CTAs now go to `/kontakt?inspiracja=AM-R00x` / `?kolekcja=…`, which pre-fills the inquiry message (whitelisted values only). R17 itself is **not** fixed by this.
- Contact facts centralised in `apps/web/src/lib/site.ts`; switching to the Avitus mailbox is a one-line change once verified.
- Tests: `apps/web/src/lib/site.test.ts` (sitemap/robots contract, nav, JSON-LD, prefill whitelist).

Rollback: production web before this release = tag `deployed-web` at `c366500`. Revert the merge commit on `main` → CI → web redeploy. A 308 for `www` may stay cached in browsers after rollback; it points to the working apex, so it is harmless.

## Privacy gate (open, owner/legal)
The inquiry form collects name, e-mail, phone and free text, and there is no GDPR Art. 13 information notice or privacy policy. This is legal copy → owner/lawyer approval is required before publishing. Claude will prepare a draft for review in `docs/` (not published). Until then lead intake works but is not legally complete.

## Still blocked
- Self-hosted photos: wait for rights/privacy review of the 7 Drive folders (46 images, 2 videos, per GPT inventory). The live site keeps legacy hotlinks until then.
- Mailbox switch: wait for delivery test.
- Analytics: wait for GPT recommendation + owner approval (consent implications).

## Photo rights — owner statement (2026-11-28)
The owner stated in the Claude session: all realization photos may be used; usage rights were granted by the workshop owner and photographer Kuba Boguta (to be added to the project later), and the owner takes full responsibility for this consent.
Consequence: the **rights** gate for the 7 Drive folders is closed by owner statement. The **privacy** check stays: before publishing, each photo is screened by Claude for faces, house numbers, documents, customer-identifying interiors and EXIF/GPS metadata. Public derivatives are stripped of metadata; originals do not go into the public repository.
Access: the connected Drive account of this Claude session cannot see folder `1kDFHCBQ…` ("Requested entity was not found"). The folders must be shared with this account (read-only), or the photos uploaded another way.

## Release evidence — 1A-1 (2026-11-28)
- PR [#44](https://github.com/dudsi101-svg/Avitus-Materia-OS/pull/44) merged as `bb04059` after green CI on head `aec5ada`. Diff scope verified: only `apps/web/**` and `docs/**`.
- main CI run 46090376483 succeeded; Deploy Fly Production redeployed web only. `deployed-web` = `bb04059`, `deployed-api` unchanged (`18b10a9`).
- Production smoke (same day): all public pages 200; `/robots.txt`, `/sitemap.xml`, `/opengraph-image` 200; `www` → 308 apex; canonical + JSON-LD + `summary_large_image` on home; `/kreator` `noindex, follow`, no `/kreator` links on home; realization CTAs → `/kontakt?inspiracja=…`; `api.avitus-materia.com/ready` 200; `/api/inquiry` with empty payload → 400 (rejected by web validation, no lead written).
- Observation (not a regression, also seen on 2026-11-14): time-to-first-byte from this sandbox varies 2–23 s even for prerendered cache HITs (request served via Fly edge `ord`, app in `fra`). The sandbox egress proxy may be the cause; needs an independent measurement (e.g. PageSpeed Insights) before any infrastructure conclusion.
- Rollback target if needed: revert `bb04059` → web returns to `c366500`.
