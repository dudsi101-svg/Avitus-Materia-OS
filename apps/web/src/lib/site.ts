// Single source of public site facts. Change contact data here only.
import { legalEntity } from './legal-entity';
export const SITE_URL = 'https://avitus-materia.com';
export const SITE_HOST = 'avitus-materia.com';
export const LEGACY_WWW_HOST = 'www.avitus-materia.com';

export const BRAND_NAME = 'Avitus Materia';

// The target mailbox biuro@avitus-materia.com is not yet verified (owner decision
// 2026-11-28). Keep the working legacy mailbox until delivery is tested.
export const contact = {
  phoneDisplay: '+48 724 042 596',
  phoneHref: 'tel:+48724042596',
  phoneE164: '+48724042596',
  email: 'biuro@stolarnia-drakkar.pl',
  street: 'Krzesimów 56A',
  postalCode: '21-007',
  locality: 'Mełgiew',
  region: 'lubelskie',
  country: 'PL',
} as const;

export const addressLine = `${contact.street} · ${contact.postalCode} ${contact.locality}`;

// Indexable public pages. /kreator stays reachable but is excluded until R17
// (catalog-backed configurator) is fixed — it currently renders a demo.
export const indexableRoutes = ['/', '/o-nas', '/realizacje', '/kolekcje', '/dla-firm', '/kontakt'] as const;

export const navLinks = [
  ['O nas', '/o-nas'],
  ['Realizacje', '/realizacje'],
  ['Kolekcje', '/kolekcje'],
  ['Dla firm', '/dla-firm'],
  ['Kontakt', '/kontakt'],
] as const;

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BRAND_NAME,
    legalName: legalEntity.name,
    taxID: legalEntity.nip,
    url: SITE_URL,
    telephone: contact.phoneE164,
    description:
      'Indywidualne meble i elementy wnętrz z litego, starego i odzyskanego drewna. Pracownia pod Lublinem.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.street,
      postalCode: contact.postalCode,
      addressLocality: contact.locality,
      addressRegion: contact.region,
      addressCountry: contact.country,
    },
    areaServed: 'PL',
  };
}

const CODE = /^[A-Z]{2}-R\d{3}$/;
const COLLECTIONS = ['SORA', 'RUSTIC', 'OLD OAK'] as const;

/** Builds a safe prefill for the inquiry message from ?inspiracja= / ?kolekcja=. */
export function inquiryContextFromSearch(search: string): string {
  const params = new URLSearchParams(search);
  const parts: string[] = [];
  const code = params.get('inspiracja')?.trim().toUpperCase();
  if (code && CODE.test(code)) parts.push(`Inspiracja: realizacja ${code}.`);
  const collection = params.get('kolekcja')?.trim().toUpperCase();
  if (collection && (COLLECTIONS as readonly string[]).includes(collection)) parts.push(`Kierunek: kolekcja ${collection}.`);
  return parts.length ? `${parts.join(' ')} ` : '';
}
