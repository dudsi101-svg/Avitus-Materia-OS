// Legal entity behind the Avitus Materia brand. Single source of truth for
// company identifiers on the public site (footer, privacy notice, JSON-LD).
//
// HOW TO UPDATE: edit the values below, set `verifiedAt` to the check date and
// `source` to where the data came from, then follow the checklist in
// docs/LEGAL_ENTITY.md. Do not put personal data of board members here.
export const legalEntity = {
  name: 'Stolarnia Drakkar Spółka z ograniczoną odpowiedzialnością',
  shortName: 'Stolarnia Drakkar sp. z o.o.',
  brand: 'Avitus Materia',
  street: 'Krzesimów 56A',
  postalCode: '21-007',
  locality: 'Mełgiew',
  krs: '0001071931',
  nip: '7123465786',
  regon: '527053184',
  shareCapitalPln: '5 000',
  // Registry court is required by art. 206 KSH. Not yet confirmed by the owner,
  // so it is not rendered until filled in.
  registryCourt: null as string | null,
  verifiedAt: '2026-11-28',
  source: 'owner statement in Claude session, 2026-11-28',
} as const;

/** Company disclosure line (art. 206 § 1 KSH style) built only from confirmed fields. */
export function companyDisclosure(): string {
  const e = legalEntity;
  const parts = [
    `${e.brand} jest marką spółki ${e.shortName}`,
    `${e.street}, ${e.postalCode} ${e.locality}`,
    e.registryCourt ? `${e.registryCourt}, KRS ${e.krs}` : `KRS ${e.krs}`,
    `NIP ${e.nip}`,
    `REGON ${e.regon}`,
    `kapitał zakładowy ${e.shareCapitalPln} zł`,
  ];
  return `${parts.join(' · ')}.`;
}
