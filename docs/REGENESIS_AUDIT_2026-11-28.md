# Regenesis — recovery checkpoint 2026-11-28
Status: preliminary, read-only audit of existing system; no production or application changes.
## Evidence
- Latest returned commit c36650058e787946f4579f81e77b36c6fdfe16d0 (2026-10-01), PR41 private web/API route recovery. Deployment outcome unverified.
- README and PROJECT_STATE describe merged Sprints 0–9; CLAUDE_HANDOFF still describes 0–3. NEXT_ACTION and PROJECT_STATE dated 2026-09-29 precede PR41.
- WORK_BOARD still claims Codex catalog lane; open PR search returned none. Verify closure and main HEAD with git.
- 2026-11-28 follow-up: alternative public content fetch succeeded for www and apex homepage and /kreator. Both hostnames returned matching extracted content. Creator displays working-draft/demo text, default table 220 x 100 cm, no verified submission. API https://avitus-materia-api.fly.dev/ready returned {"status":"ready"}. Direct https://avitus-materia-web.fly.dev/kreator timed out in this fetch. No authenticated checks, browser interaction, release provenance or DB checks performed; timeout is not proof of outage.
- Previous checkpoint: production login, workshop physical truth, manufacturing/QC/delivery/actual-cost loop incomplete; backup restore, alert proof, broader tenant invariants and intake safeguards open. Revalidate before claiming completion.
## Coordination
Existing AGENTS.md and DD-023 remain authoritative. GPT leads architecture, evidence reconciliation and review; Claude primary implementation engineer and technical recovery. No new architecture decision or migration/sprint ID reserved. Human retains approval of high-impact actions.
## Claude first assignment (proposed; claim own lane before writes)
1. Fetch main; inventory branches/PRs and exact deployed web/API releases; compare actual code and runtime. Use existing authorized access; no secrets in output.
2. Run local lint/typecheck/tests, report failures and environment limits. Inspect prior PR41, catalog path, shared-package deploy detection.
3. Test public homepage and /kreator read-only, API readiness and fail-closed access; distinguish demo fallback from functional catalog. No real submission without approved test environment.
4. Report Fly release/image provenance, migration state and backup inventory using non-destructive checks. No deploy, reset, merge or credential changes.
5. Write evidence on separate branch in docs/REGENESIS_TECHNICAL_EVIDENCE.md; provide commit, commands, timestamps, outputs (redacted), risks, proposed minimal fixes. Do not touch GPT audit files or shared roots before coordination.
## GPT next
Review technical evidence; reconcile PROJECT_STATE, NEXT_ACTION and handoff via separate PR. Prioritize P0 gates, then working intake/operator identity, then closed-loop order/project/physical cost. Explore product DNA as a proposal only after baseline; do not replace accepted model.
## Acceptance
Every capability has evidence, environment, timestamp and status (verified / historical / unknown / failed). No claim of production parity without release provenance and actual behavior. No automatic merge or deploy.
