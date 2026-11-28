import Link from 'next/link';
import { companyDisclosure } from '../lib/legal-entity';
import { addressLine, contact } from '../lib/site';
import { BrandMark } from './brand-mark';

export function SiteFooter() {
  return (
    <footer className="v04Footer">
      <div className="v04Shell v04FooterGrid">
        <div className="v04FooterBrand">
          <BrandMark compact />
          <div>
            <strong>AVITUS MATERIA</strong>
            <p>Naturalne materiały. Rzeczywiste historie.</p>
          </div>
        </div>
        <div>
          <span className="v04FooterLabel">MARKA</span>
          <Link href="/o-nas">O nas</Link>
          <Link href="/realizacje">Realizacje</Link>
          <Link href="/kolekcje">Kolekcje</Link>
        </div>
        <div>
          <span className="v04FooterLabel">WSPÓŁPRACA</span>
          <Link href="/dla-firm">Dla firm</Link>
          <Link href="/kontakt">Kontakt</Link>
        </div>
        <div>
          <span className="v04FooterLabel">KONTAKT</span>
          <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
          <span>{addressLine}</span>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </div>
      <div className="v04Shell v04FooterLegal">
        <p>{companyDisclosure()}</p>
      </div>
    </footer>
  );
}
