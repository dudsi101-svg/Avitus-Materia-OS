/**
 * Realizations shown on the public site. Photos are self-hosted derivatives built by
 * scripts/build-web-media.py from the owner's originals (privacy-screened, metadata removed).
 * Titles follow the realization inventory; wood species, finish and dimensions stay out of
 * public copy until the workshop confirms them (data/media/realizations.json: TO_CONFIRM).
 */
export type Realization = {
  code: string;
  title: string;
  category: string;
  alt: string;
  /** Path prefix of the derivatives: `${image}-480.webp` and `${image}-960.webp`. */
  image: string;
  width: number;
  height: number;
};

export const realizationNote = 'Realizacja z naszej pracowni.';

export const realizations: readonly Realization[] = [
  { code: 'AM-R007', title: 'Stół ze starego drewna', category: 'STÓŁ', image: '/media/realizacje/am-r007', width: 960, height: 720,
    alt: 'Masywny stół z postarzanych desek na grubych nogach, ustawiony na żwirze.' },
  { code: 'AM-R001', title: 'Komoda — drewno i stal', category: 'KOMODA', image: '/media/realizacje/am-r001', width: 960, height: 1280,
    alt: 'Długa komoda z drewnianym korpusem, ciemnymi metalowymi frontami i stalową podstawą.' },
  { code: 'AM-R005', title: 'Biurko narożne', category: 'BIURKO', image: '/media/realizacje/am-r005', width: 960, height: 720,
    alt: 'Drewniane biurko w kształcie litery L z szufladami, na poddaszu.' },
  { code: 'AM-R002', title: 'Okrągły stolik kawowy', category: 'STOLIK', image: '/media/realizacje/am-r002', width: 960, height: 1280,
    alt: 'Okrągły drewniany stolik kawowy z krzyżową podstawą w salonie.' },
  { code: 'AM-R004', title: 'Lada z motywem drzewa', category: 'LADA', image: '/media/realizacje/am-r004', width: 960, height: 708,
    alt: 'Front drewnianej lady z płycinami i wypalonym motywem drzewa w łodzi.' },
  { code: 'AM-R003', title: 'Szafka RTV', category: 'SZAFKA RTV', image: '/media/realizacje/am-r003', width: 960, height: 720,
    alt: 'Niska, długa szafka RTV z ciemnego drewna z szufladą i otwartymi półkami.' },
  { code: 'AM-R006', title: 'Witryna i stół ogrodowy', category: 'WITRYNA + STÓŁ', image: '/media/realizacje/am-r006', width: 960, height: 540,
    alt: 'Drewniana witryna z przeszklonymi drzwiami i długi stół na trawniku przed pracownią.' },
];

export const collectionCopy = [
  {
    label: 'SORA',
    title: 'Spokojna forma. Precyzyjny detal.',
    text: 'Kierunek inspirowany Japandi: naturalne proporcje, lekkość i funkcjonalność bez wizualnego hałasu.',
  },
  {
    label: 'RUSTIC',
    title: 'Charakter materiału na pierwszym planie.',
    text: 'Stare i nowe drewno, szczotkowany dąb, wyrazista struktura i trwała konstrukcja.',
  },
  {
    label: 'OLD OAK',
    title: 'Stary dąb bez udawania nowego.',
    text: 'Naturalne spękania, ślady czasu i ręczna obróbka. Każdy element zachowuje własną historię.',
  },
] as const;
