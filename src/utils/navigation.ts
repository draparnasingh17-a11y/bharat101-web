export type PageId =
  | 'home'
  | 'about'
  | 'who-we-seek'
  | 'guidelines'
  | 'selection-framework'
  | 'xtraordinaires'
  | 'top-nominations'
  | 'stories'
  | 'opportunities'
  | 'partnerships'
  | 'faqs'
  | 'contact'
  | 'nominate'
  | 'privacy'
  | 'terms';

export type NominationMode = 'self' | 'endorse';

export interface NavItem {
  id: PageId;
  label: string;
  shortLabel?: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'who-we-seek', label: 'Who We Seek'},
  {id: 'guidelines', label: 'Guidelines'},
  {id: 'selection-framework', label: 'Selection Framework'},
  {id: 'xtraordinaires', label: 'The Xtraordinaires'},
  {id: 'top-nominations', label: 'Top Nominations'},
  {id: 'stories', label: 'Stories & Insights'},
  {id: 'opportunities', label: 'The Collective'},
  {id: 'partnerships', label: 'Partnerships'},
  {id: 'contact', label: 'Contact'},
] as const;

export const FOOTER_QUICK_LINKS: readonly NavItem[] = [
  {id: 'home', label: 'Home'},
  {id: 'about', label: 'About'},
  {id: 'who-we-seek', label: 'Who We Seek'},
  {id: 'guidelines', label: 'Guidelines'},
  {id: 'top-nominations', label: 'Top Nominations'},
  {id: 'opportunities', label: 'The Collective'},
  {id: 'faqs', label: 'FAQs'},
  {id: 'contact', label: 'Contact'},
] as const;

export const FOOTER_LEGAL_LINKS: readonly NavItem[] = [
  {id: 'privacy', label: 'Privacy Policy'},
  {id: 'terms', label: 'Terms & Conditions'},
  {id: 'guidelines', label: 'Nomination Guidelines'},
] as const;

const VALID_PAGE_IDS = new Set<string>([
  'home',
  'about',
  'who-we-seek',
  'guidelines',
  'selection-framework',
  'xtraordinaires',
  'top-nominations',
  'stories',
  'opportunities',
  'partnerships',
  'faqs',
  'contact',
  'nominate',
  'privacy',
  'terms',
]);

export const PAGE_TITLES: Record<PageId, string> = {
  home: 'BHARAT 101 XTRAORDINAIRES™ — 2027 Edition | A Curated Initiative by ManSophy',
  about: 'About the Initiative | BHARAT 101 XTRAORDINAIRES™ — 2027 Edition',
  'who-we-seek': 'Who We Seek | BHARAT 101 XTRAORDINAIRES™ — 2027 Edition',
  guidelines: 'Nomination Guidelines | BHARAT 101 XTRAORDINAIRES™ — 2027 Edition',
  'selection-framework': 'Selection Framework | BHARAT 101 XTRAORDINAIRES™ — 2027 Edition',
  xtraordinaires: 'The Xtraordinaires | BHARAT 101 XTRAORDINAIRES™ — 2027 Edition',
  'top-nominations': 'Our Top Nominations for 2027 | BHARAT 101 XTRAORDINAIRES™ — 2027 Edition',
  stories: 'Stories & Insights | BHARAT 101 XTRAORDINAIRES™ — 2027 Edition',
  opportunities: 'The Collective & Opportunities | BHARAT 101 XTRAORDINAIRES™ — 2027 Edition',
  partnerships: 'Partnerships | BHARAT 101 XTRAORDINAIRES™ — 2027 Edition',
  faqs: 'Frequently Asked Questions | BHARAT 101 XTRAORDINAIRES™ — 2027 Edition',
  contact: 'Contact | BHARAT 101 XTRAORDINAIRES™ — 2027 Edition',
  nominate: 'Nominate Now | BHARAT 101 XTRAORDINAIRES™ — 2027 Edition',
  privacy: 'Privacy Policy | BHARAT 101 XTRAORDINAIRES™ — 2027 Edition',
  terms: 'Terms & Conditions | BHARAT 101 XTRAORDINAIRES™ — 2027 Edition',
};

/**
 * Parses a URL hash string (e.g. "#about", "#/guidelines", "") into a valid PageId.
 * Falls back safely to 'home' for unknown or empty hashes.
 */
export function parseHashToPage(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!cleaned) {
    return 'home';
  }
  return VALID_PAGE_IDS.has(cleaned) ? (cleaned as PageId) : 'home';
}

/**
 * Formats a PageId into a canonical URL hash string.
 */
export function pageToHash(page: PageId): string {
  return page === 'home' ? '#home' : `#${page}`;
}

/**
 * Returns the browser document title for a given page.
 */
export function getDocumentTitle(page: PageId): string {
  return PAGE_TITLES[page] ?? PAGE_TITLES.home;
}

export type NominationWindowPhase = 'upcoming' | 'open' | 'evaluation' | 'announced';

/**
 * Determines the current phase of the 2027 Edition nomination schedule
 * based on a reference UTC date string (YYYY-MM-DD) or Date instance.
 */
export function getNominationPhase(referenceDate: Date | string): NominationWindowPhase {
  const date = typeof referenceDate === 'string' ? new Date(`${referenceDate}T00:00:00Z`) : referenceDate;
  const time = date.getTime();
  const openStart = Date.UTC(2026, 11, 1); // 01 Dec 2026
  const closeEnd = Date.UTC(2027, 0, 31, 23, 59, 59); // 31 Jan 2027
  const announcement = Date.UTC(2027, 2, 5); // 05 Mar 2027

  if (time < openStart) {
    return 'upcoming';
  }
  if (time <= closeEnd) {
    return 'open';
  }
  if (time < announcement) {
    return 'evaluation';
  }
  return 'announced';
}
