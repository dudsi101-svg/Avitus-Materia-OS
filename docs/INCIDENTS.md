# Incidents

## INC-001 — Public inquiry form returned HTTP 500

**Date:** 2026-09-27  
**Severity:** P0  
**Status:** fixed in `fix/api-listen-ipv6`

### Impact
`POST https://avitus-materia.com/api/inquiry` returned HTTP 500, so website inquiries did not reach the CRM. Public pages and the API readiness endpoint remained healthy, therefore the normal health checks did not detect the customer-path outage.

### Root cause
The public Next.js web app was configured to call the API through Fly private networking at `http://avitus-materia-api.internal:4000`. Fly `.internal` private networking resolves over IPv6. The NestJS API process listened only on `0.0.0.0` (IPv4), so private IPv6 connections were refused.

### Immediate mitigation
Point the web application at the public TLS API endpoint while the code fix is being rolled out:

```bash
fly secrets set AVITUS_API_URL=https://avitus-materia-api.fly.dev -a avitus-materia-web
```

The public inquiry API key remains server-side in the web application.

### Permanent fix
- add validated `API_LISTEN_HOST` configuration;
- keep the portable default `0.0.0.0` for local/non-IPv6 environments;
- set `API_LISTEN_HOST = "::"` in `fly.api.toml` so the Fly API process accepts IPv6/private-network connections while remaining compatible with Fly's dual-stack proxy path;
- bind NestJS using the validated host instead of hard-coding IPv4.

### Verification
After deployment:

1. `GET https://avitus-materia-api.fly.dev/ready` must be healthy;
2. submit the production inquiry form and expect HTTP 201 with `{ "ok": true }`;
3. confirm the resulting public inquiry / CRM lead exists;
4. inspect API logs and confirm the process listens on `[::]:4000`.

### Rollback
If the Fly runtime does not accept the IPv6 wildcard as expected, set `API_LISTEN_HOST` back to `0.0.0.0` and temporarily keep the web application on the public API URL until the private-network path is revalidated.

### Prevention
Readiness probes are not sufficient for cross-service customer journeys. Maintain an end-to-end production smoke test for `website -> inquiry proxy -> API -> CRM intake` in addition to service-level health checks.

## INC-002 — Public web slow after 2026-11-28 releases (open)

**Status:** open, cause unknown. **Severity:** high: customer-facing pages take 3–35 s and some requests time out.
**Detected:** 2026-11-28 02:25 UTC, post-deploy verification by Claude.

### Timeline (UTC)
- 00:12–00:27: baseline. Web pages respond in 0.2–0.8 s (see `REGENESIS_TECHNICAL_EVIDENCE.md`).
- 02:13: PR #47 (Next 15.5.26 → 15.5.29), #46 (self-hosted photos) and #48 (configurator gate marker) merged.
- 02:15–02:20: deploy run 46097128735 deploys web; *Verify public web* passes. 02:20–02:25: API redeployed with identical code; readiness OK.
- 02:25 onward: web TTFB 3–14 s; intermittent 15–25 s timeouts on `avitus-materia.com` **and** `avitus-materia-web.fly.dev`.
- 02:31–02:40: run 46097175176 redeploys web (#48). The slowness persists at 02:42, 02:50 and 03:00.
- From the owner's own network (desktop browser), `/realizacje` loaded in 35.6 s with TTFB 11.6 s; static `_next` chunks took 4–24 s.

### Evidence
- API through the same Fly edge stays fast (`/ready` 0.3–0.6 s), so this is not the client network or the edge in general.
- Even static files (`/robots.txt`, 8 KB WebP, `_next/static` chunks) are slow, so the slowness is not page rendering or the catalog call.
- The same `main` build locally: 1–30 ms per page. 120 concurrent requests with an unreachable API configured (the F2 production condition) stay at 1–3 ms.
- Memory: a clean comparison shows `next-server` at about 194 MB for both 15.5.26 and 15.5.29. An earlier reading of +185 MB was an artefact of orphaned test servers and is withdrawn.
- Content is correct: 7 realization cards, self-hosted images, 0 requests to `stolarnia-drakkar.pl`.

### Not yet observable (no Fly access in the agent session)
Machine state and count, CPU/memory/swap metrics, restarts or OOM kills, health-check results, VM size, and web logs.

### Next diagnostic steps (read-only first)
1. In the Fly dashboard, open `avitus-materia-web` → Monitoring / Machines: check CPU, memory, restarts and the health check on `/` (30 s interval, 5 s timeout).
2. `flyctl status -a avitus-materia-web`, `flyctl machine list -a avitus-materia-web`, `flyctl logs --no-tail -a avitus-materia-web`.
3. If the machine is saturated or stuck: restart it (reversible), then re-measure. If it is undersized: decide on VM memory (cost decision for the owner).
4. Rollback option if needed: redeploy `bb04059` (pre-merge web), which reintroduces the Next.js RCE advisory. Prefer it only if the evidence points at the release.

### GPT handoff — 2026-11-28, read-only follow-up
- Current external GET checks: apex homepage and direct Fly robots.txt both timed out within 12 s; API custom domain /ready returned ready (fetch latency 409 ms, not a TTFB measurement). INC-002 remains open.
- GitHub Actions run 46102011402, job 140846333054: deploy targets skipped, token validation succeeded; only Verify configurator capability failed. Its redacted runtime telemetry: web.catalog reason=network_failure, origin_kind=fly_private, api_url_present=true, api_key_present=true, code=TIMEOUT. Same timeout in runs 46097128735 and 46097175176; historical run 36870473760 recorded both public and private route timeouts. This narrows F2 to runtime transport/timeout; presence alone does not prove key validity. It does not establish root cause of slow static web assets.
- Deploy logs 46097175176 show two web machines 8744470b025468 and 7813431cee0058 reached started state, with health-check phases about 175 s each before good state. Earlier run 46097128735 also shows prolonged health phase (~143 s). These are historical machine IDs and state, not current inventory. No OOM or CPU/memory metrics established.
- fly.web.toml declares auto-stop, auto-start, min_machines_running=1, region fra, GET / every 30 s, 5 s timeout. Actual live machine sizing and state unknown.
- Blocker: current GPT connector can read GitHub job logs but cannot run Fly commands directly; connected browser context unavailable. No restart performed. Existing deploy token was validated within trusted GitHub Actions, never retrieved or exposed. Do not use PR workflows to access production secrets. No rollback, DNS, VM size, API or database change.
- Next: obtain authenticated Fly dashboard access, capture current state/metrics and sanitized logs, restart only the affected web machine(s) sequentially with health verification (do not restart API/database), compare bounded public requests before/after. If no recovery, investigate resource saturation or host/edge routing with Fly support; no size change without owner approval. Preserve patched Next version.
- Proposed recovery acceptance: five successful sequential GETs per homepage, robots and representative static asset from public domain and direct Fly origin, no timeouts, TTFB <=2 s as provisional recovery target, API /ready stays healthy. Recheck after 10–15 min; catalog/lead intake remains a separate unresolved functional gate. No synthetic POST authorized.
- Coordination: GPT owns this incident evidence-only lane on gpt/inc-002-recovery-evidence. Claude website lane remains intact; no shared identifiers reserved, no WORK_BOARD overlap with PR42.
