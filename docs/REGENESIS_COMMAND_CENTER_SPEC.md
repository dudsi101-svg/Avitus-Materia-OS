# Command Center — Regenesis proposal v0.1
2026-11-28. GPT lane, PR42. Proposal only, no application changes, no deployment authorization. Baseline main bb040595a7f4df07c68b8b2b99d7accaa2991228. Read PR43 technical evidence and PR44 merged web stage.
## Priority override
PR43 reports critical Next dependency advisory (verify current advisory/lockfile before patch), ambiguous configurator smoke marker reproduced locally, R17 runtime fallback, unproven contact intake, absent production operator identity and admin deployment. Security patch and truthful deployment/lead-intake evidence precede feature rollout. Claude owns apps/web; coordinate shared lockfile/deployment workflow and apps/admin dependency update explicitly before code. No synthetic production write without authorization. PR44 SEO changes merged; release not independently verified. Do not conflate hiding R17 with fixing it.
## Existing interface evidence
apps/admin/src/app/page.tsx imports ConfigurationRequestConsole, LeadConsole, CustomerConsole, SalesFoundationConsole. Existing console source includes lead creation, conversion and identity linking, opportunity creation, schema-driven configuration, pricing and governed quote readiness/sent transitions. These are code-present, not proof of production availability. PR43 reports 89 local tests passed on older base c366500, clean migrations 0000–0011 and successful build. Admin not deployed; external auth fail-closed.
## Product direction
L0 action queue: explicit task/exception, responsible actor, due time, source record, permitted action.
L1 operations: commercial funnel, orders/projects, materials, quality. Only show implemented capabilities as usable.
L2 management: stage aging, quote conversion, estimated vs actual costs, quality/rework; no fabricated baseline.
L3 strategy: trends and scenario assumptions, distinct from facts.
L4 intelligence: scoped read-only recommendations, evidence links, human approval for consequential writes.
## UI contract
Navigation by domain and role, not assumed global access. Each view displays environment, data freshness, source status and permission state. Missing data renders unknown, never zero. Planned capabilities are visibly disabled or separately labeled as concept. Distinguish empty/unauthorized/unavailable/stale/loading states. All real actions call existing domain services with permission checks, audit and idempotency where applicable; no dev-header auth in production. No client PII in public previews or repository. Demo data isolated and marked, never sent to production.
## Capability progression
1. Read-only standalone preview (GPT chat prototype already produced; not actual build).
2. Verify real local admin screenshot/build against pinned commit and seeded synthetic data; no production access required.
3. Resolve security/deployment/identity gates and choose approved IdP.
4. Complete commercial workflow UX including quote governance and order/project read views; only after claim and scope review.
5. Pilot physical-truth data collection and measured job closeout; expand manufacturing and margin views based on evidence.
6. Add analytics and AI advisory views only after source metrics and access controls proven.
## Acceptance criteria
Every live metric has formula, source, scope, as-of and missing-data rule. No unsupported capability claims. Keyboard/mobile usability, permissions and fail-closed states tested. Production releases require relevant approval and CI. Preview is not release evidence.
## Coordination
Claude website lane retains owner-approved web-only release authority. GPT docs lane does not edit apps/web, apps/admin, apps/api, workflows, lockfile, migrations, or Claude technical evidence. Reconcile WORK_BOARD with current main before merge; no new shared IDs reserved. Notify Claude of P0 dependency coordination before any implementation. Sources PR43, PR44, PROJECT_STATE.md, admin console source at bb04059.
