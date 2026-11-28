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
