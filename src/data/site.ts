/**
 * Editable site configuration. Everything in [brackets] is a placeholder to fill in.
 * Translated copy lives in src/i18n/en.ts and src/i18n/fr.ts; this file holds facts and numbers.
 */
export type Locale = 'en' | 'fr';
/** A value that differs per language. */
export type L<T = string> = Record<Locale, T>;

export const locales: Locale[] = ['en', 'fr'];
export const defaultLocale: Locale = 'en';

export type PriceId = 'onePage' | 'business' | 'app' | 'branding';

export interface Project {
  id: string;
  client: L;
  year: string;
  /** Optional client quote, shown in the loose-print dialog. */
  quote?: { text: L; by: L };
  /** Optional link to the live project. When empty the "See it live" link stays hidden. */
  url?: string;
  /** Optional screenshot or animated SVG in public/, 16:10. Without one the print shows the slot text. */
  image?: string;
  /** False keeps the project off the leaflet's Work panel; it is still reachable in the pop-up. */
  leaflet?: boolean;
}

export const site = {
  name: 'Nicolai Drobyshevski',
  initials: 'N.D.',
  /** Production URL lives in astro.config.mjs (site). */
  city: { en: 'Lille', fr: 'Lille' } as L,
  region: 'France',
  email: 'nicolai.drobyshevski@pm.me',
  telegram: { handle: '@ndrobyshevski', url: 'https://t.me/ndrobyshevski' },
  /** wa.me link: the number in international format, digits only. */
  whatsapp: { label: '+33 6 63 54 04 21', url: 'https://wa.me/33663540421' },
  /** Web3Forms access key (public by design). Get one at web3forms.com; PUBLIC_WEB3FORMS_KEY overrides it. */
  web3formsKey: '5062091b-6b4c-42be-822a-410df0accc90',
  /** Booking page for the 15-minute call (Cal.com, Calendly, ...). */
  bookingUrl: 'https://cal.com/[your-handle]',
  /** Month projects can start, shown in the imprint and on the cover. */
  bookingFrom: { en: 'January', fr: 'janvier' } as L,
  socials: [
    { name: 'Telegram', url: 'https://t.me/ndrobyshevski' },
    { name: 'WhatsApp', url: 'https://wa.me/33663540421' },
  ],
  languages: { en: 'English, French, Russian', fr: 'Français, anglais, russe' } as L,
  replyTime: { en: 'within 48 hours', fr: 'sous 48 heures' } as L,
  /** Four price rows. Names and descriptions are in the dictionaries, keyed by id. */
  prices: [
    { id: 'onePage', amount: { en: '280', fr: '280' } },
    { id: 'business', amount: { en: '660', fr: '660' }, featured: true },
    { id: 'app', amount: { en: '240', fr: '240' } },
    { id: 'branding', amount: { en: '150', fr: '150' } },
  ] as { id: PriceId; amount: L; featured?: boolean }[],
  /** Shown under the prices; keep or replace with your own VAT mention. */
  vat: { en: 'VAT not applicable, art. 293 B du CGI.', fr: 'TVA non applicable, art. 293 B du CGI.' } as L,
  /** Projects for the Work panel and the loose-print dialog: the first gets the big print, the rest are rows. Kind, descriptions and screenshot text are in the dictionaries, in the same order; pop-up screenshots are in gallery.ts. */
  projects: [
    { id: 'planner', client: { en: 'Planner', fr: 'Planner' }, year: '2026', image: '/work/planner-week.webp' },
    { id: 'skillsoft', client: { en: 'SkillSoft', fr: 'SkillSoft' }, year: '2026', image: '/work/skillsoft-bento.webp' },
    { id: 'arc', client: { en: 'Arc', fr: 'Arc' }, year: '2026', url: 'https://arc-ko.vercel.app/?demo', image: '/work/arc-device.webp' },
    { id: 'translator', client: { en: 'Telegram translator', fr: 'Traducteur Telegram' }, year: '2026', image: '/work/translator-telegram.svg' },
    { id: 'cards', client: { en: 'French Cards', fr: 'Cartes de français' }, year: '2026', image: '/work/cards-flashcard.webp' },
  ] as Project[],
  /** Legal notice details (mentions légales). */
  legal: {
    publisher: 'Nicolai Drobyshevski EI (entrepreneur individuel)',
    siret: 'SIRET 132 680 711 00018, RCS Lille Métropole 132 680 711',
    address: "Cité Albert Camus, logement V111, boulevard Paul Langevin, 59650 Villeneuve-d'Ascq, France",
    phone: '+33 6 63 54 04 21',
    director: 'Nicolai Drobyshevski',
    host: 'Railway Corporation, 548 Market St Suite 68956, San Francisco, CA 94104, États-Unis, railway.com',
  },
};

export type Site = typeof site;
