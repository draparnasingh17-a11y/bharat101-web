export const EDITORIAL_ASSETS = {
  heroVisionaries: '/src/assets/images/hero_indian_visionaries_1795945212141.jpg',
  heroArchitecture: '/src/assets/images/hero_bharat_architecture_1795938698242.jpg',
  compendiumVolume: '/src/assets/images/compendium_editorial_volume_1795938697913.jpg',
  conclaveCourtyard: '/src/assets/images/bharat_conclave_courtyard_1795938700888.jpg',
} as const;

export const OFFICIAL_CONTACTS = {
  phones: [
    {display: '+91 9565440066', href: 'https://wa.me/919565440066', tel: 'tel:+919565440066'},
    {display: '7905528277', href: 'https://wa.me/917905528277', tel: 'tel:+917905528277'},
  ],
  emails: [
    {address: 'mansophybiz@gmail.com', href: 'mailto:mansophybiz@gmail.com'},
    {address: 'rishiv.vns@gmail.com', href: 'mailto:rishiv.vns@gmail.com'},
  ],
  mansophyUrl: 'https://www.mansophy.com',
} as const;

export interface WhoShouldBePartItem {
  id: string;
  label: string;
  iconKey:
    | 'founders'
    | 'doctors'
    | 'scientists'
    | 'technocrats'
    | 'bureaucrats'
    | 'educators'
    | 'professionals'
    | 'social'
    | 'creators'
    | 'culture';
}

export const WHO_SHOULD_BE_PART: readonly WhoShouldBePartItem[] = [
  {id: 'founders', label: 'Founders & Entrepreneurs', iconKey: 'founders'},
  {id: 'doctors', label: 'Doctors & Healthcare Leaders', iconKey: 'doctors'},
  {id: 'scientists', label: 'Scientists & Researchers', iconKey: 'scientists'},
  {id: 'technocrats', label: 'Technocrats & AI Innovators', iconKey: 'technocrats'},
  {id: 'bureaucrats', label: 'Bureaucrats & Public Leaders', iconKey: 'bureaucrats'},
  {id: 'educators', label: 'Educators & Academics', iconKey: 'educators'},
  {id: 'professionals', label: 'Professionals & Industry Experts', iconKey: 'professionals'},
  {id: 'social', label: 'Social Innovators', iconKey: 'social'},
  {id: 'creators', label: 'Creators & Influencers', iconKey: 'creators'},
  {id: 'culture', label: 'Culture & Knowledge Champions', iconKey: 'culture'},
] as const;

export interface WhyJoinItem {
  id: string;
  title: string;
  iconKey: 'recognition' | 'showcase' | 'network' | 'dialogues';
}

export const WHY_JOIN_ITEMS: readonly WhyJoinItem[] = [
  {
    id: 'recognition',
    title: 'National Recognition & Credible Visibility',
    iconKey: 'recognition',
  },
  {
    id: 'showcase',
    title: 'Showcase Your Work, Journey & Vision',
    iconKey: 'showcase',
  },
  {
    id: 'network',
    title: "Connect with a Cross-Sector Visionaries' Network",
    iconKey: 'network',
  },
  {
    id: 'dialogues',
    title: 'Dialogues, Stories, Publications & Collaborations',
    iconKey: 'dialogues',
  },
] as const;

export const SCHEDULE_DATES = [
  {
    label: 'NOMINATIONS OPEN',
    date: '01 DECEMBER 2026',
  },
  {
    label: 'NOMINATIONS CLOSE',
    date: '31 JANUARY 2027',
  },
  {
    label: 'SELECTED COHORT ANNOUNCEMENT',
    date: '05 MARCH 2027',
  },
] as const;

export const TRUST_PRINCIPLES = [
  'NO SELF-NOMINATIONS',
  'ZERO NOMINATION FEES',
  'INDEPENDENT VERIFICATION',
] as const;

export interface CategoryDomain {
  id: string;
  index: string;
  title: string;
  description: string;
  iconKey: 'enterprise' | 'social' | 'education' | 'innovation' | 'leadership' | 'culture';
}

export const NOMINEE_CATEGORIES: readonly CategoryDomain[] = [
  {
    id: 'enterprise',
    index: '01',
    title: 'ENTERPRISE & ENTREPRENEURSHIP',
    description: 'Business leaders, industrialists, entrepreneurs and startup founders.',
    iconKey: 'enterprise',
  },
  {
    id: 'social',
    index: '02',
    title: 'SOCIAL TRANSFORMATION',
    description: 'Social entrepreneurs, community leaders and development changemakers.',
    iconKey: 'social',
  },
  {
    id: 'education',
    index: '03',
    title: 'EDUCATION & KNOWLEDGE',
    description: 'Academicians, researchers, educationists and institution builders.',
    iconKey: 'education',
  },
  {
    id: 'innovation',
    index: '04',
    title: 'INNOVATION & TECHNOLOGY',
    description: 'Scientists, innovators, technologists and creators of future-oriented solutions.',
    iconKey: 'innovation',
  },
  {
    id: 'leadership',
    index: '05',
    title: 'PROFESSIONAL & INSTITUTIONAL LEADERSHIP',
    description: 'Corporate leaders, professionals and organisational visionaries.',
    iconKey: 'leadership',
  },
  {
    id: 'culture',
    index: '06',
    title: 'CULTURE, SUSTAINABILITY & NATION BUILDING',
    description: 'Cultural contributors, environmental leaders and sustainability practitioners.',
    iconKey: 'culture',
  },
] as const;

export const THREE_PILLARS = [
  {
    numeral: 'I',
    title: 'RECOGNISE',
    description: 'Discover and celebrate extraordinary individuals and their meaningful contributions.',
  },
  {
    numeral: 'II',
    title: 'AMPLIFY',
    description: 'Document and share their journeys through the annual compendium, digital stories and media opportunities.',
  },
  {
    numeral: 'III',
    title: 'CONNECT',
    description: 'Bring together distinguished leaders to exchange knowledge, explore opportunities and collaborate on meaningful initiatives.',
  },
] as const;

export const SIX_OPPORTUNITIES = [
  {
    number: '01',
    title: 'DISTINGUISHED NATIONAL RECOGNITION',
    description:
      'Formal induction into the 2027 national cohort of 101 extraordinary Indians recognised for consequential contribution and institutional excellence.',
  },
  {
    number: '02',
    title: 'ANNUAL COMPENDIUM & LEGACY DOCUMENTATION',
    description:
      'Permanent archival documentation of each visionary’s journey, ventures and ideas in the annual printed and digital compendium.',
  },
  {
    number: '03',
    title: 'NATIONAL & INTERNATIONAL STORYTELLING',
    description:
      'Curated editorial profiles, digital features and strategic media showcases amplifying impactful work across national and global audiences.',
  },
  {
    number: '04',
    title: 'DISTINGUISHED LEADERSHIP COLLECTIVE',
    description:
      'Membership in a curated national fellowship of builders, thinkers and changemakers committed to dialogue and shared purpose.',
  },
  {
    number: '05',
    title: 'COLLABORATIVE PROJECT OPPORTUNITIES',
    description:
      'Access to cross-sector working groups and high-trust institutional partnerships addressing enduring priorities for Bharat@2047.',
  },
  {
    number: '06',
    title: 'THOUGHT LEADERSHIP & ANNUAL CONCLAVE',
    description:
      'Invitations to convene, speak and contribute perspectives at the annual national conclave and curated thematic leadership dialogues.',
  },
] as const;

export const NOMINATION_STEPS = [
  {
    step: 'STEP 1',
    title: 'RECOMMEND',
    fullHeading: 'STEP 1 — RECOMMEND',
    description:
      'A credible third party recommends an extraordinary individual. Self-nominations are not accepted.',
  },
  {
    step: 'STEP 2',
    title: 'SHARE THE STORY',
    fullHeading: 'STEP 2 — SHARE THE STORY',
    description:
      "Submit a one-page story describing the nominee's journey, achievements, contributions and impact, along with supporting evidence.",
  },
  {
    step: 'STEP 3',
    title: 'VERIFICATION & SELECTION',
    fullHeading: 'STEP 3 — VERIFICATION & SELECTION',
    description:
      'Eligible nominations undergo independent scrutiny, verification and jury evaluation. Selected cohort announcement: 05 March 2027.',
  },
] as const;

export const ABOUT_PURPOSES = [
  {
    number: '01',
    title: 'RECOGNITION',
    description: 'Celebrate individuals whose contributions deserve wider acknowledgement.',
  },
  {
    number: '02',
    title: 'DOCUMENTATION',
    description:
      'Preserve inspiring stories of struggles, achievements, ventures, ideas and lasting legacies through an annual compendium.',
  },
  {
    number: '03',
    title: 'COLLECTIVE ENGAGEMENT',
    description:
      'Connect selected individuals through leadership interactions, thematic working groups and opportunities for collaboration.',
  },
] as const;

export const PHILOSOPHY_TENETS = [
  'Substance over status.',
  'Contribution over popularity.',
  'Impact over publicity.',
  'Collaboration over competition.',
] as const;
