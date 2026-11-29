import {ArrowRight, Check, ShieldCheck} from 'lucide-react';
import {AshokaWatermark} from '../components/AshokaWatermark';
import {FaqAccordion} from '../components/FaqAccordion';
import {TricolorHairline} from '../components/TricolorRule';
import {
  ONE_PAGE_STORY_PROMPTS,
  STRONG_NOMINATION_CRITERIA,
  VERIFICATION_DISCLAIMER_NOTES,
  WHO_CAN_BE_NOMINATED,
  WHO_CAN_NOMINATE,
} from '../data/step2Content';
import type {NominationMode, PageId} from '../utils/navigation';

interface GuidelinesPageProps {
  onNavigate: (page: PageId, mode?: NominationMode) => void;
}

export function GuidelinesPage({onNavigate}: GuidelinesPageProps) {
  return (
    <div className="bg-[#FFFFFF]">
      {/* 1. PAGE HEADER BANNER */}
      <section className="relative overflow-hidden bg-[#102A50] text-[#FFFFFF] py-16 md:py-24 border-b border-[#B38A4A]/25">
        <div
          className="absolute -right-24 top-1/2 -translate-y-1/2 pointer-events-none"
          aria-hidden="true"
        >
          <AshokaWatermark className="w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] text-[#F7F5EF] opacity-[0.05]" />
        </div>
        <div className="relative max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 mb-5">
              <TricolorHairline variant="editorial" onDark />
              <span className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                2027 EDITION · NOMINATION GUIDELINES &amp; FAQs
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFFFFF] tracking-tight leading-[1.15]">
              Nomination Guidelines &amp; Official FAQs
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#FFFFFF]/84 max-w-[66ch] leading-[1.72]">
              Everything you need to know before submitting a self-nomination or endorsing an
              extraordinary Indian visionary for BHARAT 101 XTRAORDINAIRES™ — 2027 Edition.
            </p>
          </div>
        </div>
      </section>

      {/* 2. ELIGIBILITY & DUAL NOMINATION ROUTES — Pure White (#FFFFFF) */}
      <section className="py-16 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Card 1: WHO CAN BE NOMINATED? */}
            <article className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-7 sm:p-9">
              <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                01 · ELIGIBILITY
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#102A50] tracking-tight leading-[1.2]">
                Who Can Be Nominated?
              </h2>
              <div className="mt-4 mb-6">
                <TricolorHairline variant="editorial" />
              </div>

              <ul className="space-y-4 text-[15px] sm:text-base text-[#1E293B] leading-[1.72]">
                {WHO_CAN_BE_NOMINATED.map((point, idx) => (
                  <li key={point} className="flex items-start gap-3.5">
                    <span className="font-serif text-sm font-bold text-[#B38A4A] tabular-nums mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Card 2: WHO CAN NOMINATE OR ENDORSE? */}
            <article className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-7 sm:p-9">
              <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                02 · SELF-NOMINATIONS &amp; ENDORSERS
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#102A50] tracking-tight leading-[1.2]">
                Who Can Nominate or Endorse?
              </h2>
              <div className="mt-4 mb-6">
                <TricolorHairline variant="editorial" />
              </div>

              <ul className="divide-y divide-[#102A50]/12">
                <li className="pb-3 flex items-center gap-3 text-[15px] sm:text-base font-semibold text-[#102A50]">
                  <Check
                    className="w-4 h-4 text-[#B38A4A] shrink-0"
                    aria-hidden="true"
                    strokeWidth={1.5}
                  />
                  <span>Visionaries nominating themselves directly (Self-Nomination).</span>
                </li>
                {WHO_CAN_NOMINATE.map((nominator) => (
                  <li
                    key={nominator}
                    className="py-2.5 last:pb-0 flex items-center gap-3 text-[15px] sm:text-[15.5px] text-[#1E293B]"
                  >
                    <Check
                      className="w-4 h-4 text-[#102A50]/70 shrink-0"
                      aria-hidden="true"
                      strokeWidth={1.5}
                    />
                    <span>{nominator}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {/* 3. MERIT & INTEGRITY GOVERNANCE BANNER */}
          <div className="bg-[#102A50] text-[#FFFFFF] border border-[#B38A4A]/25 rounded-2xl p-7 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-[#B38A4A]">
                  <ShieldCheck className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  <span className="text-xs font-sans font-semibold tracking-[0.2em] uppercase">
                    DUAL-ROUTE MERIT GOVERNANCE
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight leading-[1.2]">
                  Self-Nominations &amp; Third-Party Endorsements Both Welcome
                </h2>
                <p className="text-sm sm:text-[15px] text-[#FFFFFF]/84 leading-relaxed">
                  Every nomination—whether submitted directly or endorsed by a peer—undergoes the
                  same zero-fee, independent verification and six-dimension weighted jury review.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('nominate', 'self')}
                  className="group inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] text-[#FFFFFF] text-xs font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer"
                >
                  <span>Nominate Yourself</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('selection-framework')}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full border border-[#FFFFFF]/40 hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#102A50] text-xs font-semibold tracking-[0.1em] uppercase transition-colors cursor-pointer"
                >
                  <span>Selection Framework</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHAT MAKES A STRONG NOMINATION & STORY PROMPTS — Warm Ivory (#F7F5EF) */}
      <section className="py-16 md:py-24 bg-[#F7F5EF] border-y border-[#102A50]/12">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-7 sm:p-9">
              <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                QUALITIES WE VALUE
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#102A50] tracking-tight leading-[1.2]">
                What Makes a Strong Nomination?
              </h2>
              <ul className="mt-6 space-y-3">
                {STRONG_NOMINATION_CRITERIA.map((criterion, idx) => (
                  <li
                    key={criterion}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-[#F7F5EF] border border-[#102A50]/10 text-sm font-medium text-[#102A50]"
                  >
                    <span className="font-serif text-xs font-bold text-[#B38A4A] tabular-nums mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{criterion}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-7 sm:p-9">
              <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                NARRATIVE &amp; VISION GUIDE
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#102A50] tracking-tight leading-[1.2]">
                The One-Page Story &amp; Bharat@2047 Vision
              </h2>
              <ol className="mt-6 space-y-3">
                {ONE_PAGE_STORY_PROMPTS.map((item) => (
                  <li
                    key={item.number}
                    className="flex items-baseline gap-3.5 p-3.5 rounded-xl bg-[#F7F5EF] border border-[#102A50]/10 text-sm font-medium text-[#102A50]"
                  >
                    <span className="font-serif text-sm font-bold text-[#B38A4A] shrink-0 tabular-nums">
                      {item.number}
                    </span>
                    <span>{item.question}</span>
                  </li>
                ))}
              </ol>
              <ul className="mt-6 pt-5 border-t border-[#102A50]/12 space-y-2 text-xs text-[#4B5563]">
                {VERIFICATION_DISCLAIMER_NOTES.map((note) => (
                  <li key={note}>· {note}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SEARCHABLE 18 V2 FAQs ACCORDION — Pure White (#FFFFFF) */}
      <section id="official-faqs" className="py-16 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-6">
          <div>
            <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
              FREQUENTLY ASKED QUESTIONS (18 V2 FAQs)
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#102A50] tracking-tight leading-[1.2]">
              Answers to Key Questions
            </h2>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </div>
  );
}
