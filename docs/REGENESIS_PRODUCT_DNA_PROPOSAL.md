# Product DNA — Regenesis proposal v0.1
Date: 2026-11-28. Status: PROPOSED, not accepted architecture. Owner: GPT architecture lane. No schema, code, deployment, migration or shared ID changes. Claude technical recovery remains independent.

## Thesis
Product DNA is a versioned projection across authoritative domain records, not a duplicate product table or universal mutable JSON document. Preserve DD-029 (Order commercial truth; Project execution truth), existing ConfigurationVersion and QuoteVersion boundaries and controlled AI tools. Existing documentation is design evidence, not proof of implementation.

## Dimensions and ownership
| Dimension | Existing domain anchors | Proposed extension / gap |
|---|---|---|
| Intent | Opportunity, Configuration, ProductPreference (spec) | distinguish explicit requirement, preference, assumption and measured constraint |
| Design | Product, ProductOptionDefinition, ConfigurationVersion, Specification | versioned geometry references and validation results |
| Matter | MaterialType, MaterialBatch, MaterialItem | provenance evidence, measured moisture and grade |
| Structure | Specification | versioned BOM/assembly graph, tolerances and approved technical interpretation |
| Process | WorkflowTemplate, ProductionJob, ProductionOperation | versioned routing and resource capability |
| Economy | PriceCalculation, QuoteVersion, ProjectFinancialSnapshot | estimated vs actual cost variance by component |
| Realization | OrderItem, Project, MaterialReservation, QualityCheck | finished physical instance identity and as-built deviations |
| Lifecycle | Delivery, Installation, MediaAsset | service history, maintenance and repair evidence |
| Intelligence | AIRecommendation, AIAction, DomainEvent | scoped similarity, confidence, feedback and policy evaluation |

## Identity and truth
Separate product family/type, configuration version, approved technical specification revision, commercial order line, physical instance, and material batch/item. Never identify all with one ID. Each fact has authoritative owner, organization scope, unit, source reference, observation/effective time, recorded time and verification state where applicable. Missing is unknown, not zero. Historical versions immutable; changes use revisions/change requests. Projection records the exact source revisions and generation time; stale projections cannot authorize manufacturing or price.

## Translation pipeline
Intent -> ConfigurationVersion -> approved Specification revision -> versioned BOM + routing -> cost estimate -> approved QuoteVersion -> OrderItem -> Project/ProductionJob -> actual consumption/time/QC -> as-built instance -> delivery/service -> variance evidence.
Quoting may precede detailed manufacturing engineering: use an explicitly provisional BOM/estimate, then validate approved technical release before production. Material substitution or significant geometry change requires review and change control; no silent commercial rewrite. AI imagery is illustrative, never machine instructions.

## Pilot (synthetic, not actual workshop data)
One oak table, 2200 x 1000 mm nominal top; thickness, moisture, grade, joinery, base loads, waste and costs unknown until verified. Capture customer requirements and source; freeze configuration; verify manufacturability; create approved specification and component requirements; estimate labor/material; link quote/order; record measured usage and time; QC; compare estimate vs actual. No invented price, capacity or material stock.

## Acceptance gates
1. Reproduce quote inputs and version references; no cross-tenant references.
2. Explain every production component and operation from approved specification; block unresolved technical requirements.
3. Track planned vs actual quantity/time/cost with units and source; handle waste/rework and corrections.
4. Record as-built deviations and approval; preserve accepted commercial snapshot.
5. Verify scope/authorization, audit, idempotency and failure paths; no arbitrary AI writes.
6. Validate one real closed-loop job before expanding; metrics: quote preparation time, estimate error, rework, actual margin, traceability completeness. Baseline first, no arbitrary targets.

## Minimal roadmap
A: document mapping and validate actual catalog and existing schema after Claude evidence.
B: collect one verified workshop job and stage facts; no production imports yet.
C: propose smallest missing specification/BOM/routing slice based on evidence; reserve IDs via DD-023 only when implementation authorized.
D: close actual cost and QC loop, then expose scoped projections and AI advisory tools.
E: consider interoperability (CAD/CAM, supplier/partner contracts) once internal semantics proven.
No new database, graph engine, microservice or generic ontology required at this stage.

## Open decisions
Physical instance grain (one table vs assembly/serialized component); approved technical authority; units/tolerance standards per operation; evidence retention; ownership of cross-organization sharing and IP; when estimates become binding. Human decision required for policy and commercial commitments.

## Sources
docs/DOMAIN_MODEL.md, docs/DATA_MODEL.md, docs/AI_PRODUCT_CONFIGURATOR.md, docs/PRODUCT_VISION.md, AGENTS.md, docs/PROJECT_STATE.md on main; not independently verified against live DB. This proposal does not alter the technical recovery scope.
