export interface EvaluationDimension {
  index: string;
  dimension: string;
  weightage: number;
}

export const EVALUATION_WEIGHTAGE: readonly EvaluationDimension[] = [
  {index: '01', dimension: 'Innovation, originality and uniqueness', weightage: 20},
  {index: '02', dimension: 'Demonstrated achievement and contribution', weightage: 20},
  {index: '03', dimension: 'Future relevance and Bharat@2047 potential', weightage: 20},
  {index: '04', dimension: 'Leadership and execution capability', weightage: 15},
  {index: '05', dimension: 'Ethicality, integrity and credibility', weightage: 15},
  {index: '06', dimension: 'Human and societal impact', weightage: 10},
] as const;

export const SELECTION_JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Nomination',
    description: 'Self-nomination or credible third-party endorsement submitted with narrative and evidence.',
  },
  {
    step: '02',
    title: 'Preliminary Screening',
    description: 'Initial completeness, nationality and domain alignment check by the secretariat.',
  },
  {
    step: '03',
    title: 'Evidence Verification',
    description: 'Independent validation of milestones, public records, credentials and supporting dossiers.',
  },
  {
    step: '04',
    title: 'Independent Jury Evaluation',
    description: 'Weighted multi-dimensional scoring across all six institutional evaluation criteria.',
  },
  {
    step: '05',
    title: 'Final Selection',
    description: 'Shortlist moderation and merit-based finalisation of the 2027 Edition cohort.',
  },
  {
    step: '06',
    title: 'Consent & Profile Approval',
    description: 'Formal nominee confirmation and editorial sign-off of the archival profile.',
  },
  {
    step: '07',
    title: 'Digital Recognition',
    description: 'Official national recognition announcement, digital certificate and editorial showcase.',
  },
  {
    step: '08',
    title: 'Collective Engagement',
    description: 'Invitation to join the voluntary Xtraordinaires Collective, dialogues and thematic groups.',
  },
] as const;

export const PARTNERSHIP_CATEGORIES = [
  'Presenting Partner',
  'Principal Strategic Partner',
  'Knowledge Partner',
  'Institutional Partner',
  'Industry Partner',
  'Technology Partner',
  'Media Partner',
  'Outreach Partner',
  'Programme Support Partner',
] as const;

export type PartnershipCategory = (typeof PARTNERSHIP_CATEGORIES)[number];

export interface FutureDomain {
  number: string;
  title: string;
  summary: string;
}

export const FUTURE_BUILDING_DOMAINS: readonly FutureDomain[] = [
  {
    number: '01',
    title: 'Future Enterprises',
    summary: 'Scalable ventures, indigenous manufacturing, MSME excellence and global Indian brands.',
  },
  {
    number: '02',
    title: 'AI & Deep Tech',
    summary: 'Artificial intelligence, semiconductors, robotics, space-tech, biotech and digital public infrastructure.',
  },
  {
    number: '03',
    title: 'Science & Research',
    summary: 'Fundamental discovery, applied R&D, healthcare breakthroughs and translational science.',
  },
  {
    number: '04',
    title: 'Education & Human Capital',
    summary: 'Institution building, skilling ecosystems, pedagogy innovation and next-generation mentorship.',
  },
  {
    number: '05',
    title: 'Social Innovation',
    summary: 'Grassroots empowerment, rural prosperity, inclusive finance and civic transformation.',
  },
  {
    number: '06',
    title: 'Sustainability & Climate',
    summary: 'Clean energy, circular economy, water stewardship, regenerative agriculture and climate resilience.',
  },
  {
    number: '07',
    title: 'Strategic Leadership',
    summary: 'Public governance, institutional reform, policy architecture and cross-sector executive excellence.',
  },
  {
    number: '08',
    title: 'Indian Knowledge & Culture',
    summary: 'Heritage preservation, arts, languages, classical wisdom and contemporary cultural storytelling.',
  },
] as const;

export interface PartnershipEnquiryForm {
  organisationName: string;
  website: string;
  contactPerson: string;
  designation: string;
  officialEmail: string;
  mobile: string;
  partnershipCategory: string;
  message: string;
}

export interface GeneralEnquiryForm {
  name: string;
  email: string;
  mobile: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function getTotalEvaluationWeightage(): number {
  return EVALUATION_WEIGHTAGE.reduce((sum, item) => sum + item.weightage, 0);
}

export function validatePartnershipForm(
  form: PartnershipEnquiryForm,
): Partial<Record<keyof PartnershipEnquiryForm, string>> {
  const errors: Partial<Record<keyof PartnershipEnquiryForm, string>> = {};
  if (!form.organisationName.trim()) {
    errors.organisationName = 'Please enter your organisation name.';
  }
  if (!form.contactPerson.trim()) {
    errors.contactPerson = 'Please enter the contact person’s full name.';
  }
  if (!form.designation.trim()) {
    errors.designation = 'Please enter your designation.';
  }
  if (!form.officialEmail.trim()) {
    errors.officialEmail = 'Please enter an official email address.';
  } else if (!EMAIL_REGEX.test(form.officialEmail.trim())) {
    errors.officialEmail = 'Please enter a valid email address.';
  }
  if (form.mobile.replace(/\D/g, '').length < 7) {
    errors.mobile = 'Please enter a valid mobile number.';
  }
  if (!form.partnershipCategory.trim()) {
    errors.partnershipCategory = 'Please select a partnership category.';
  }
  if (!form.message.trim()) {
    errors.message = 'Please share a brief overview of your proposed collaboration.';
  }
  return errors;
}

export function validateGeneralEnquiryForm(
  form: GeneralEnquiryForm,
): Partial<Record<keyof GeneralEnquiryForm, string>> {
  const errors: Partial<Record<keyof GeneralEnquiryForm, string>> = {};
  if (!form.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!form.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (form.mobile.replace(/\D/g, '').length < 7) {
    errors.mobile = 'Please enter a valid mobile number.';
  }
  if (!form.message.trim()) {
    errors.message = 'Please enter your message or query.';
  }
  return errors;
}

export function buildPartnershipMailtoUrl(form: PartnershipEnquiryForm): string {
  const subject = `[Partnership Enquiry — ${form.partnershipCategory}] ${form.organisationName.trim()}`;
  const body = [
    'Dear BHARAT 101 XTRAORDINAIRES Secretariat,',
    '',
    'We are writing to express interest in partnering with BHARAT 101 XTRAORDINAIRES — 2027 Edition.',
    '',
    `Organisation Name: ${form.organisationName.trim()}`,
    `Website: ${form.website.trim() || 'N/A'}`,
    `Contact Person: ${form.contactPerson.trim()}`,
    `Designation: ${form.designation.trim()}`,
    `Official Email: ${form.officialEmail.trim()}`,
    `Mobile: ${form.mobile.trim()}`,
    `Partnership Category: ${form.partnershipCategory.trim()}`,
    '',
    'Message:',
    form.message.trim(),
  ].join('\n');

  return `mailto:mansophybiz@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildPartnershipWhatsAppUrl(form: PartnershipEnquiryForm): string {
  const text = [
    `*BHARAT 101 XTRAORDINAIRES — Partnership Enquiry*`,
    `Category: ${form.partnershipCategory.trim()}`,
    `Organisation: ${form.organisationName.trim()}`,
    `Website: ${form.website.trim() || 'N/A'}`,
    `Contact: ${form.contactPerson.trim()} (${form.designation.trim()})`,
    `Email: ${form.officialEmail.trim()}`,
    `Mobile: ${form.mobile.trim()}`,
    `Message: ${form.message.trim()}`,
  ].join('\n');

  return `https://wa.me/919565440066?text=${encodeURIComponent(text)}`;
}

export function buildGeneralEnquiryMailtoUrl(form: GeneralEnquiryForm): string {
  const subject = `[General Enquiry — BHARAT 101 XTRAORDINAIRES] ${form.name.trim()}`;
  const body = [
    'Dear BHARAT 101 XTRAORDINAIRES Secretariat,',
    '',
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Mobile: ${form.mobile.trim()}`,
    '',
    'Message:',
    form.message.trim(),
  ].join('\n');

  return `mailto:mansophybiz@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildGeneralEnquiryWhatsAppUrl(form: GeneralEnquiryForm): string {
  const text = [
    `*BHARAT 101 XTRAORDINAIRES — General Enquiry*`,
    `Name: ${form.name.trim()}`,
    `Email: ${form.email.trim()}`,
    `Mobile: ${form.mobile.trim()}`,
    `Message: ${form.message.trim()}`,
  ].join('\n');

  return `https://wa.me/919565440066?text=${encodeURIComponent(text)}`;
}
