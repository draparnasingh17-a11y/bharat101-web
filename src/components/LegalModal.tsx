import {X} from 'lucide-react';
import {useEffect, useRef} from 'react';

export type LegalModalType = 'privacy' | 'terms';

interface LegalModalProps {
  type: LegalModalType | null;
  onClose: () => void;
}

interface LegalSection {
  heading: string;
  body: string;
}

const LEGAL_CONTENT: Record<
  LegalModalType,
  {
    kicker: string;
    title: string;
    effectiveDate: string;
    intro: string;
    sections: readonly LegalSection[];
  }
> = {
  privacy: {
    kicker: 'GOVERNANCE & DATA STEWARDSHIP',
    title: 'Privacy Policy',
    effectiveDate: '2027 Edition · Effective 01 December 2026',
    intro:
      'BHARAT 101 XTRAORDINAIRES — 2027 Edition (A National Initiative by MANSOPHY) is committed to protecting the confidentiality, accuracy and integrity of personal and institutional information submitted during the nomination, verification and documentation process.',
    sections: [
      {
        heading: '1. Scope of Information Collected',
        body: 'We collect information voluntarily provided through the official third-party nomination form, including nominator credentials, nominee biographical and contact details (submitted with nominee consent), the one-page narrative, and optional supporting evidence such as CVs, institutional reports, photographs and published media references.',
      },
      {
        heading: '2. Purpose & Strict Confidentiality of Nomination Records',
        body: 'All nomination records are used exclusively for preliminary eligibility screening, administrative tracking via unique nomination reference numbers, independent verification of claimed achievements, and evaluation by the independent jury. Unpublished nomination dossiers are treated as strictly confidential and are not disclosed publicly.',
      },
      {
        heading: '3. Independent Verification & Nominee Consent',
        body: 'To uphold institutional integrity, the programme team and authorised verifiers may contact the nominator, the nominee, or listed independent references and institutions solely to validate factual claims. A nominee’s explicit consent is required before a nomination advances to final consideration or publication.',
      },
      {
        heading: '4. Non-Commercial Use & Data Protection',
        body: 'MANSOPHY does not sell, rent, trade or commercially exploit personal data collected under BHARAT 101 XTRAORDINAIRES. Reasonable administrative and technical safeguards are maintained to protect records against unauthorised access, alteration or disclosure.',
      },
      {
        heading: '5. Retention, Withdrawal & Corrections',
        body: 'A nomination may be withdrawn or updated through a written request to the official programme contact prior to final selection. Selected cohort profiles published in the Annual Compendium and digital channels remain part of the initiative’s historical archive unless corrected for factual accuracy.',
      },
    ],
  },
  terms: {
    kicker: 'INSTITUTIONAL GOVERNANCE & PARTICIPATION',
    title: 'Terms & Conditions',
    effectiveDate: '2027 Edition · Effective 01 December 2026',
    intro:
      'These Terms & Conditions govern access to this website and participation in the nomination, verification, recognition and collective engagement processes of BHARAT 101 XTRAORDINAIRES — 2027 Edition, a national initiative organised by MANSOPHY.',
    sections: [
      {
        heading: '1. Non-Commercial Nature & Zero Nomination Fees',
        body: 'BHARAT 101 XTRAORDINAIRES is a merit-led national recognition initiative. There are zero nomination fees, processing fees or mandatory financial charges at any stage of submission, scrutiny, verification or cohort selection.',
      },
      {
        heading: '2. Third-Party Nominations & Accuracy of Information',
        body: 'Self-nominations are strictly not permitted. Nominators attest that they are recommending the nominee in good faith and that all facts, narratives and supporting materials submitted are truthful to the best of their knowledge. Misrepresentation or unverifiable claims may result in disqualification.',
      },
      {
        heading: '3. Independent Verification & Finality of Jury Decisions',
        body: 'Submission of a nomination does not guarantee selection. Every eligible submission is subject to screening, independent verification and assessment by an independent jury. The organisers may request additional documentation where necessary, reserve the right to select fewer than 101 individuals if required standards are not met, and all final selection decisions are binding.',
      },
      {
        heading: '4. No Guarantee of Commercial or Institutional Outcomes',
        body: 'Recognition as part of the 2027 cohort and voluntary participation in The Leadership Collective facilitate dialogue, visibility and peer introductions. Membership does not guarantee funding, investment, commercial contracts, media coverage or government/institutional appointments.',
      },
      {
        heading: '5. Intellectual Property & Compendium Publicity Consent',
        body: 'Upon verified selection and explicit written acceptance by a chosen honouree, the honouree grants MANSOPHY a non-exclusive, royalty-free right to edit, publish and archive their verified biographical profile, approved photographs and story in BHARAT 101 XTRAORDINAIRES — 2027 (print and digital compendium) and associated editorial storytelling initiatives. All initiative trademarks, editorial layouts and compendium materials remain the intellectual property of MANSOPHY.',
      },
    ],
  },
};

export function LegalModal({type, onClose}: LegalModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!type) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [type, onClose]);

  if (!type) {
    return null;
  }

  const content = LEGAL_CONTENT[type];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-[#102A50]/75 backdrop-blur-[2px]"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-modal-title"
        aria-describedby="legal-modal-intro"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-3xl max-h-[86vh] flex flex-col bg-[#F7F5EF] text-[#222222] border border-[#B38A4A]/35"
      >
        {/* Modal Header */}
        <div className="bg-[#102A50] text-[#FFFFFF] px-6 py-5 sm:px-8 sm:py-6 border-b border-[#B38A4A]/25 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
              {content.kicker}
            </p>
            <h2
              id="legal-modal-title"
              className="mt-1.5 font-serif text-2xl sm:text-3xl font-semibold text-[#FFFFFF] tracking-tight leading-[1.15]"
            >
              {content.title}
            </h2>
            <p className="mt-1 text-xs text-[#FFFFFF]/70 tracking-[0.06em]">
              {content.effectiveDate}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${content.title}`}
            className="inline-flex items-center justify-center w-10 h-10 text-[#FFFFFF]/80 hover:text-[#E0BE6F] border border-[#FFFFFF]/20 hover:border-[#B38A4A] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Legal Body */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8 space-y-6">
          <p
            id="legal-modal-intro"
            className="text-sm sm:text-[15px] text-[#222222] leading-[1.8] pb-5 border-b border-[#102A50]/12"
          >
            {content.intro}
          </p>

          <div className="space-y-6">
            {content.sections.map((section) => (
              <section key={section.heading}>
                <h3 className="font-serif text-lg font-semibold text-[#102A50] tracking-tight leading-[1.15]">
                  {section.heading}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] text-[#475569] leading-[1.8]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <p className="pt-5 border-t border-[#102A50]/12 text-xs tracking-[0.14em] uppercase text-[#475569]">
            BHARAT 101 XTRAORDINAIRES — 2027 EDITION · A National Initiative by MANSOPHY
          </p>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#FFFFFF] px-6 py-4 sm:px-8 border-t border-[#102A50]/12 flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center min-h-[42px] px-6 py-2 rounded-full bg-[#102A50] hover:bg-[#0B1E3B] text-[#FFFFFF] text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
