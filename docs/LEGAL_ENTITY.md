# Legal entity behind the Avitus Materia brand

**Code source of truth:** `apps/web/src/lib/legal-entity.ts` (footer disclosure, JSON-LD, later privacy notice and documents).
**Last verified:** 2026-11-28, owner statement in a Claude session (values match what the owner quoted from the register).

| Field | Value | Public on site |
|---|---|---|
| Company | Stolarnia Drakkar Spółka z ograniczoną odpowiedzialnością | yes (footer) |
| Brand | Avitus Materia (brand-only rebrand, same entity) | yes |
| Registered address | Krzesimów 56A, 21-007 Mełgiew, woj. lubelskie | yes |
| KRS | 0001071931 | yes |
| NIP | 7123465786 | yes |
| REGON | 527053184 | yes |
| Share capital | 5 000 zł | yes |
| Registry court | **TO_CONFIRM** (required by art. 206 § 1 KSH) | not rendered until confirmed |
| Main activity | production of other furniture (PKD per register, not copied) | no |

Board members and shareholders are personal data, so they are deliberately **not** stored in the repository or rendered on the site. Nothing in Stage 1 requires them. They are available in the public KRS when needed.

## Update procedure (review at least quarterly, and on any company change)
1. Check the current extract in the public KRS register (wyszukiwarka-krs.ms.gov.pl) or ask the owner.
2. Edit `apps/web/src/lib/legal-entity.ts`, then set `verifiedAt` and `source`.
3. Update this table and the "Last verified" line.
4. If the name, address or identifiers change, also update the privacy notice and any document templates (later stages: quotes, orders).
5. Website-only PR → green CI → merge/deploy (owner authority 2026-11-28) → check the footer in production.

## Why the footer shows company data
Art. 206 § 1 KSH requires a limited liability company's website to state its name, registered office and address, registry court, KRS number, NIP and share capital. This applies now, not only once orders are accepted. Before launch the owner confirms this disclosure (legal copy) and the registry court.
