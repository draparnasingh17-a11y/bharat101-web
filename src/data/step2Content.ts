export interface PrincipalOpportunity {
  number: string;
  title: string;
  description: string;
  iconKey: 'award' | 'book' | 'megaphone' | 'users' | 'handshake' | 'landmark';
}

export const PRINCIPAL_OPPORTUNITIES: readonly PrincipalOpportunity[] = [
  {
    number: '01',
    title: 'Distinguished National Recognition',
    description:
      'Official recognition as one of the 101 Xtraordinaires of the 2027 Edition, with an official digital certificate and recognition profile.',
    iconKey: 'award',
  },
  {
    number: '02',
    title: 'Annual Compendium',
    description:
      "A featured profile in BHARAT 101 XTRAORDINAIRES — 2027, documenting the individual's journey, achievements, struggles, initiatives and contributions.",
    iconKey: 'book',
  },
  {
    number: '03',
    title: 'Wider Storytelling & Visibility',
    description:
      'Opportunities for profiles, interviews, podcasts, social-media campaigns, digital features and editorial outreach.',
    iconKey: 'megaphone',
  },
  {
    number: '04',
    title: 'National Leadership Collective',
    description:
      'An invitation to engage with accomplished leaders, entrepreneurs, professionals, researchers and social changemakers.',
    iconKey: 'users',
  },
  {
    number: '05',
    title: 'Personal & Collaborative Project Opportunities',
    description:
      'Opportunities to introduce personal projects, identify collaborators, explore institutional partnerships and develop joint initiatives.',
    iconKey: 'handshake',
  },
  {
    number: '06',
    title: 'Leadership Dialogues & Annual Conclave',
    description:
      'Opportunities to participate in expert discussions, thematic roundtables, knowledge-sharing engagements and the annual conclave.',
    iconKey: 'landmark',
  },
] as const;

export const THEMATIC_WORKING_GROUPS = [
  'Enterprise & Entrepreneurship.',
  'Social Innovation & Development.',
  'Education & Research.',
  'Technology & Innovation.',
  'Institutional Leadership.',
  'Sustainability & Nation Building.',
] as const;

export const COLLECTIVE_SHARING_ITEMS = [
  'Projects they wish to advance.',
  'Challenges requiring expertise or collaboration.',
  'Knowledge and professional capabilities they can offer.',
  'Opportunities they can extend to other members.',
] as const;

export const WHO_CAN_BE_NOMINATED = [
  'Indian citizens from across the country, including Indians living and working abroad, may be considered.',
  'Nominations are welcome across business, entrepreneurship, education, research, technology, social impact, professional leadership, culture, sustainability and other relevant domains.',
  'Established contributors and emerging visionaries are both eligible.',
] as const;

export const WHO_CAN_NOMINATE = [
  'Senior professionals.',
  'Business leaders and entrepreneurs.',
  'Founders, directors and institutional heads.',
  'Academicians and university authorities.',
  'Industry and professional associations.',
  'Recognised social-sector leaders.',
  "Other credible individuals familiar with the nominee's work.",
] as const;

export const NO_SELF_NOMINATION_POINTS = [
  'Self-nominations are strictly not permitted.',
  'The nomination must be submitted by a third party who can genuinely recommend the individual.',
  "The nominee's consent is required before the nomination can proceed to final consideration.",
] as const;

export const STRONG_NOMINATION_CRITERIA = [
  'Demonstrable achievements and meaningful contributions.',
  'Innovation and originality.',
  'Leadership and institution building.',
  'Social, economic or developmental impact.',
  'Ethical conduct and credibility.',
  'Inspiring personal journeys.',
  'Future-oriented vision and potential.',
] as const;

export const ONE_PAGE_STORY_PROMPTS = [
  {number: 1, question: 'Who is the nominee?'},
  {number: 2, question: 'What is their journey?'},
  {number: 3, question: 'What have they created, achieved or contributed?'},
  {number: 4, question: 'What challenges have they overcome?'},
  {number: 5, question: 'What difference has their work made?'},
  {number: 6, question: 'What makes their work distinctive?'},
  {number: 7, question: 'What is their future vision?'},
] as const;

export const VERIFICATION_STAGES = [
  {step: '01', label: 'Preliminary eligibility screening.'},
  {step: '02', label: 'Review of submitted information.'},
  {step: '03', label: 'Independent verification of claimed achievements and contributions.'},
  {step: '04', label: 'Assessment of demonstrated impact.'},
  {step: '05', label: 'Evaluation by an independent jury.'},
] as const;

export const VERIFICATION_DISCLAIMER_NOTES = [
  'The organisers may request additional information where necessary.',
  'Submission does not guarantee selection.',
  'The organisers reserve the right to select fewer than 101 individuals if the required standards are not met.',
] as const;
