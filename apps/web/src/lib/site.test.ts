import { describe, expect, it } from 'vitest';
import robots from '../app/robots';
import sitemap from '../app/sitemap';
import { companyDisclosure, legalEntity } from './legal-entity';
import { contact, indexableRoutes, inquiryContextFromSearch, localBusinessJsonLd, navLinks, SITE_URL } from './site';

describe('public site SEO contract', () => {
  it('sitemap lists only indexable apex URLs and excludes the demo configurator', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toHaveLength(indexableRoutes.length);
    expect(urls.every((url) => url.startsWith(SITE_URL))).toBe(true);
    expect(urls.some((url) => url.includes('www.'))).toBe(false);
    expect(urls.some((url) => url.includes('/kreator'))).toBe(false);
  });

  it('robots points to the sitemap and keeps API and demo out of the index', () => {
    const r = robots();
    expect(r.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
    const rule = Array.isArray(r.rules) ? r.rules[0] : r.rules;
    expect(rule?.disallow).toEqual(expect.arrayContaining(['/api/', '/kreator']));
  });

  it('navigation no longer exposes the demo configurator', () => {
    expect(navLinks.map(([, href]) => href)).not.toContain('/kreator');
  });

  it('structured data uses public contact facts and the registered legal entity', () => {
    const data = localBusinessJsonLd();
    expect(data.telephone).toBe(contact.phoneE164);
    expect(data.address.postalCode).toBe('21-007');
    expect(data.legalName).toBe(legalEntity.name);
    expect(data.taxID).toBe(legalEntity.nip);
  });

  it('company disclosure renders only confirmed fields', () => {
    const line = companyDisclosure();
    expect(line).toContain(`KRS ${legalEntity.krs}`);
    expect(line).toContain(`NIP ${legalEntity.nip}`);
    expect(line).toContain('kapitał zakładowy 5 000 zł');
    if (!legalEntity.registryCourt) expect(line).not.toMatch(/Sąd/);
  });
});

describe('inquiry context prefill', () => {
  it('accepts known realization codes and collections', () => {
    expect(inquiryContextFromSearch('?inspiracja=am-r003')).toBe('Inspiracja: realizacja AM-R003. ');
    expect(inquiryContextFromSearch('?kolekcja=OLD%20OAK')).toBe('Kierunek: kolekcja OLD OAK. ');
  });

  it('ignores unknown or injected values', () => {
    expect(inquiryContextFromSearch('?inspiracja=<script>')).toBe('');
    expect(inquiryContextFromSearch('?kolekcja=FOO')).toBe('');
    expect(inquiryContextFromSearch('')).toBe('');
  });
});
