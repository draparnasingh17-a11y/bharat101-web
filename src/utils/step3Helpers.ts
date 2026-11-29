export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface PreparationPart {
  part: string;
  title: string;
  details: string;
}

export const PREPARATION_CHECKLIST: readonly PreparationPart[] = [
  {
    part: 'Part A',
    title: 'Nomination Route & Endorser Details',
    details: 'Choose Self-Nomination or Third-Party Endorsement (with Endorser details & relationship)',
  },
  {
    part: 'Part B',
    title: 'Nominee Profile',
    details: 'Name, Designation, Organisation, City/State, Contact, Website/LinkedIn',
  },
  {
    part: 'Part C',
    title: 'Primary Area of Contribution',
    details: 'Select the domain that best reflects the visionary’s work',
  },
  {
    part: 'Part D',
    title: 'Story & Vision for Bharat@2047',
    details: 'Concise narrative of journey, impact, and future vision towards 2047',
  },
  {
    part: 'Part E',
    title: 'Supporting Evidence',
    details: 'Optional CV, profile, reports, media links (up to 5 MB)',
  },
  {
    part: 'Part F',
    title: 'Declarations & Consent',
    details: 'Good-faith accuracy attestation and verification consent',
  },
] as const;

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 1,
    question: 'Is self-nomination permitted?',
    answer:
      'Yes. Both self-nominations and credible third-party endorsements are warmly welcome for BHARAT 101 XTRAORDINAIRES™ — 2027 Edition.',
  },
  {
    id: 2,
    question: 'Who can endorse or nominate a visionary?',
    answer:
      "Individuals may nominate themselves, or be endorsed by senior professionals, founders, institutional heads, academicians, industry associations, social leaders, or credible peers familiar with the nominee's work.",
  },
  {
    id: 3,
    question: 'Is there any nomination fee?',
    answer:
      'No. Nomination is completely free for both self-nominations and third-party endorsements. There are zero hidden charges for evaluation or selection.',
  },
  {
    id: 4,
    question: 'Who is eligible to be part of BHARAT 101 XTRAORDINAIRES™?',
    answer:
      'Indian citizens across enterprise, healthcare, science, technology, AI, public leadership, education, industry, social innovation, creative spheres and culture who are making meaningful contributions towards Bharat@2047.',
  },
  {
    id: 5,
    question: 'Are Indians living and working abroad eligible?',
    answer:
      "Yes. Global Indians and members of the Indian diaspora whose work, ideas or leadership advance Bharat's progress or wider human development are eligible.",
  },
  {
    id: 6,
    question: 'Can an emerging founder, researcher or innovator apply?',
    answer:
      'Yes. Both established institution builders and emerging visionaries with original ideas, credible execution and future relevance for Bharat@2047 are welcome.',
  },
  {
    id: 7,
    question: 'Are previous awards or media fame compulsory?',
    answer:
      'No. Previous awards or media publicity are not mandatory. Evaluation prioritizes substance, originality, execution, integrity and real-world impact.',
  },
  {
    id: 8,
    question: 'What should be included in the narrative and Vision for Bharat@2047?',
    answer:
      'A clear, authentic story detailing the journey, milestones achieved, challenges overcome, measurable human or institutional impact, and how the work contributes to building Bharat@2047.',
  },
  {
    id: 9,
    question: 'How are nominations evaluated and weighted?',
    answer:
      'Every nomination is evaluated across six weighted dimensions: Innovation & Originality (20%), Demonstrated Achievement (20%), Future Relevance & Bharat@2047 Potential (20%), Leadership & Execution (15%), Ethicality & Integrity (15%), and Human & Societal Impact (10%).',
  },
  {
    id: 10,
    question: 'How are claims and achievements verified?',
    answer:
      'Through independent scrutiny of submitted supporting documents, public references, institutional verification and background checks conducted during the 8-step selection journey.',
  },
  {
    id: 11,
    question: 'Does submitting a nomination guarantee selection?',
    answer:
      'No. Selection is strictly merit-based. The initiative also reserves the right to select fewer than 101 individuals if the required editorial and ethical standards are not met.',
  },
  {
    id: 12,
    question: 'What supporting documents can be uploaded?',
    answer:
      'You may attach an optional single file (CV, profile, impact report or portfolio in PDF, DOC, DOCX, JPG or PNG format up to 5 MB) alongside links to websites, publications or media features.',
  },
  {
    id: 13,
    question: 'When will the 2027 Edition cohort be announced?',
    answer: 'The selected cohort will be officially announced on 05 March 2027.',
  },
  {
    id: 14,
    question: 'What happens after someone is selected?',
    answer:
      'Selected visionaries receive official digital recognition, archival documentation in the Annual Compendium, storytelling visibility, and an invitation to join the voluntary Xtraordinaires Collective.',
  },
  {
    id: 15,
    question: 'Is funding, investment or commercial placement guaranteed?',
    answer:
      'No. The initiative facilitates high-trust recognition, dialogues and cross-sector introductions, not guaranteed commercial contracts, funding or appointments.',
  },
  {
    id: 16,
    question: 'Does partnership or sponsorship influence selection?',
    answer:
      'Never. Selection integrity is non-negotiable. Sponsorship or institutional partnership has zero influence over nominations, jury evaluation or final selection.',
  },
  {
    id: 17,
    question: 'Is joining the ManSophy LOK — UP East Working Group mandatory?',
    answer:
      'No. The ManSophy LOK — UP East Working Group is an optional wider ManSophy community channel and is not mandatory for Bharat 101 nomination, verification or selection.',
  },
  {
    id: 18,
    question: 'Can a nomination be withdrawn or clarified after submission?',
    answer:
      'Yes. Nominators or nominees may write to mansophybiz@gmail.com or reach the secretariat via the official Contact page before final jury selection.',
  },
] as const;

export function isPlaceholderFormUrl(url: string): boolean {
  const trimmed = url.trim();
  return trimmed.length === 0 || trimmed.includes('YOUR_FORM_ID');
}

export function isLiveExternalUrl(value: string): boolean {
  const trimmed = value.trim();
  return /^https?:\/\/.+/i.test(trimmed) && !trimmed.includes('INSERT');
}

export function filterFaqs(items: readonly FaqItem[], query: string): FaqItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return [...items];
  }
  return items.filter(
    (item) =>
      item.question.toLowerCase().includes(normalized) ||
      item.answer.toLowerCase().includes(normalized),
  );
}
