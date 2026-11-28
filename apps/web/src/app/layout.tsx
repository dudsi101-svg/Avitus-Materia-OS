import type { Metadata } from 'next';
import './styles.css';
import './v04.css';
import { localBusinessJsonLd } from '../lib/site';

export const metadata: Metadata = {
  metadataBase: new URL('https://avitus-materia.com'),
  title: {
    default: 'Avitus Materia — meble na wymiar, stary dąb i naturalne drewno',
    template: '%s · Avitus Materia',
  },
  description:
    'Avitus Materia tworzy indywidualne meble i elementy wnętrz z naturalnego oraz odzyskanego drewna. Stary dąb, projekty na wymiar i rzemieślnicze wykonanie w pracowni pod Lublinem.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Avitus Materia — Built for generations',
    description:
      'Indywidualne meble i wnętrza z drewna. Naturalny materiał, projekt na wymiar i rzemieślnicze wykonanie.',
    type: 'website',
    locale: 'pl_PL',
    siteName: 'Avitus Materia',
    url: '/',
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pl">
      <body>
        <script
          type="application/ld+json"
          // Static, server-generated object; no user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
        />
        {children}
      </body>
    </html>
  );
}
