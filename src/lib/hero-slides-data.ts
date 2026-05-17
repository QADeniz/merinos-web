export type HeroSlide = {
  image: string;
  tag: string;
  line1: string;
  accent: string;
  sub: string;
  cta: string;
};

/** Initial content when `data/hero-slides.json` is missing */
export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    image: '/gallery/01.png',
    tag: '97.000+ zadovoljnih kupaca na Facebooku',
    line1: 'Tepih Centar',
    accent: 'MERINOS',
    sub: 'Najveći izbor tepiha u Sarajevu — dostava na vašu adresu, plaćanje pouzećem.',
    cta: 'Pogledaj kolekciju',
  },
  {
    image: '/gallery/02.png',
    tag: 'Asude · Klasični · Moderni',
    line1: 'Tepisi sa',
    accent: 'tradicijom',
    sub: 'Ručno tkani i orijentalni uzorci koji krase svaki dom.',
    cta: 'Istraži tepise',
  },
  {
    image: '/gallery/03.png',
    tag: 'Plaćanje pouzećem · Dostava na adresu',
    line1: 'Pronađite savršen',
    accent: 'tepih za dom',
    sub: 'Stazači, dječiji, kupatilski — povoljne cijene, brza dostava.',
    cta: 'Vidi cijene',
  },
  {
    image: '/gallery/04.png',
    tag: 'Nova kolekcija · Showroom',
    line1: 'Luksuz, kvalitet,',
    accent: 'elegancija',
    sub: 'Veliki izbor uzoraka u našem izložbenom prostoru — sve dimenzije na upit.',
    cta: 'Pogledaj kolekciju',
  },
  {
    image: '/gallery/05.png',
    tag: 'Sve dimenzije · Dostava cijela BiH',
    line1: 'Širok asortiman',
    accent: 'za svaki prostor',
    sub: 'Od klasičnih do modernih tepiha — osobna pomoć pri odabiru u poslovnici ili online.',
    cta: 'Istraži tepise',
  },
];

export function isHeroSlide(x: unknown): x is HeroSlide {
  if (!x || typeof x !== 'object') return false;
  const o = x as Record<string, unknown>;
  return (
    typeof o.image === 'string' &&
    o.image.length > 0 &&
    typeof o.tag === 'string' &&
    typeof o.line1 === 'string' &&
    typeof o.accent === 'string' &&
    typeof o.sub === 'string' &&
    typeof o.cta === 'string'
  );
}
