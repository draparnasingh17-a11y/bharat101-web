import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Compass,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {AshokaWatermark} from '../components/AshokaWatermark';
import {TricolorHairline} from '../components/TricolorRule';
import {EDITORIAL_ASSETS, SCHEDULE_DATES, WHO_SHOULD_BE_PART} from '../data/content';
import {
  EVALUATION_WEIGHTAGE,
  FUTURE_BUILDING_DOMAINS,
  SELECTION_JOURNEY_STEPS,
  getTotalEvaluationWeightage,
} from '../utils/enquiryHelpers';
import type {NominationMode, PageId} from '../utils/navigation';

export type EditorialSectionId =
  | 'who-we-seek'
  | 'selection-framework'
  | 'xtraordinaires'
  | 'stories';

interface EditorialSectionPageProps {
  section: EditorialSectionId;
  onNavigate: (page: PageId, mode?: NominationMode) => void;
}

const SECTION_META: Record<
  EditorialSectionId,
  {eyebrow: string; title: string; subtitle: string}
> = {
  'who-we-seek': {
    eyebrow: '2027 EDITION · TEN PROFILES & EIGHT DOMAINS',
    title: 'Who We Seek',
    subtitle:
      'Discovering extraordinary Indians across ten professional spheres and eight future-building domains shaping Bharat@2047™.',
  },
  'selection-framework': {
    eyebrow: 'MERIT-BASED · WEIGHTED INDEPENDENT EVALUATION',
    title: 'How We Discover the Xtraordinaires',
    subtitle:
      'A rigorous six-dimension evaluation matrix and eight-step verification journey anchored in substance, originality and ethics.',
  },
  xtraordinaires: {
    eyebrow: 'INAUGURAL NATIONAL COHORT · ANNOUNCEMENT 05 MARCH 2027',
    title: 'The Xtraordinaires',
    subtitle:
      '2027 Edition — Cohort & Stories Launching Soon. Nominations and third-party endorsements are currently open.',
  },
  stories: {
    eyebrow: 'ANNUAL COMPENDIUM & EDITORIAL FEATURES',
    title: 'Stories & Insights',
    subtitle:
      '2027 Edition — Cohort & Stories Launching Soon. Archival profiles, dialogues and visionary narratives will be unveiled following jury selection.',
  },
};

export function EditorialSectionPage({section, onNavigate}: EditorialSectionPageProps) {
  const meta = SECTION_META[section];
  const totalWeight = getTotalEvaluationWeightage();

  return (
    <div className="bg-[#FFFFFF]">
      {/* PAGE HEADER BANNER */}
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
                {meta.eyebrow}
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFFFFF] tracking-tight leading-[1.2]">
              {meta.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#FFFFFF]/84 max-w-[66ch] leading-[1.72]">
              {meta.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 1. SELECTION FRAMEWORK: 6-DIMENSION TABLE + 8-STEP JOURNEY        */}
      {/* ================================================================= */}
      {section === 'selection-framework' && (
        <>
          {/* 6-Dimension Evaluation Weightage Table — Pure White (#FFFFFF) */}
          <section className="py-16 md:py-24 bg-[#FFFFFF]">
            <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-6">
              <div>
                <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                  SIX-DIMENSION EVALUATION MATRIX
                </p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#102A50] tracking-tight leading-[1.2]">
                  Official Evaluation Weightage Table
                </h2>
              </div>

              <div
                data-testid="evaluation-weightage-table"
                className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl overflow-hidden"
              >
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#102A50] text-[#FFFFFF]">
                        <th className="py-4 px-5 sm:px-7 text-xs font-sans font-semibold tracking-[0.2em] uppercase w-20">
                          No.
                        </th>
                        <th className="py-4 px-4 sm:px-6 text-xs font-sans font-semibold tracking-[0.2em] uppercase">
                          Evaluation Dimension
                        </th>
                        <th className="py-4 px-5 sm:px-7 text-xs font-sans font-semibold tracking-[0.2em] uppercase text-right w-36">
                          Weightage
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#102A50]/12">
                      {EVALUATION_WEIGHTAGE.map((row) => (
                        <tr key={row.index} className="hover:bg-[#F7F5EF] transition-colors">
                          <td className="py-4 px-5 sm:px-7 font-serif text-sm font-bold text-[#B38A4A] tabular-nums">
                            {row.index}
                          </td>
                          <td className="py-4 px-4 sm:px-6 text-[15px] sm:text-base font-medium text-[#102A50]">
                            {row.dimension}
                          </td>
                          <td className="py-4 px-5 sm:px-7 text-right">
                            <span className="inline-flex items-center justify-center min-w-[58px] px-2.5 py-0.5 rounded bg-[#F7F5EF] border border-[#B38A4A]/35 font-serif text-sm font-bold text-[#8E6A31] tabular-nums">
                              {row.weightage}%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="bg-[#F7F5EF] border-t border-[#102A50]/20">
                        <td
                          colSpan={2}
                          className="py-4 px-5 sm:px-7 font-serif text-base font-bold text-[#102A50]"
                        >
                          Total Evaluation Score
                        </td>
                        <td className="py-4 px-5 sm:px-7 text-right">
                          <span className="inline-flex items-center justify-center min-w-[64px] px-3 py-0.5 rounded bg-[#102A50] text-[#E0BE6F] font-serif text-sm font-bold tabular-nums">
                            {totalWeight}%
                          </span>
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* 8-Step Merit-Based Selection Journey — Warm Ivory (#F7F5EF) */}
          <section className="py-16 md:py-24 bg-[#F7F5EF] border-y border-[#102A50]/12">
            <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-10">
              <div className="space-y-6">
                <div>
                  <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                    END-TO-END GOVERNANCE
                  </p>
                  <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#102A50] tracking-tight leading-[1.2]">
                    8-Step Merit-Based Selection Journey
                  </h2>
                </div>

                <ol
                  data-testid="selection-journey-steps"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
                >
                  {SELECTION_JOURNEY_STEPS.map((stage) => (
                    <li
                      key={stage.step}
                      className="bg-[#FFFFFF] border border-[#102A50]/12 hover:border-[#B38A4A]/55 rounded-xl p-6 flex flex-col justify-between transition-colors"
                    >
                      <div>
                        <div className="flex items-baseline justify-between pb-3 mb-4 border-b border-[#102A50]/10">
                          <span className="font-serif text-2xl font-bold text-[#B38A4A] tabular-nums">
                            {stage.step}
                          </span>
                          <span className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#102A50]/65">
                            STEP {stage.step}
                          </span>
                        </div>
                        <h3 className="font-serif text-lg font-bold text-[#102A50] tracking-tight leading-[1.2]">
                          {stage.title}
                        </h3>
                        <p className="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                          {stage.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Integrity Governance Note — Crisp All-Around Hairline */}
              <div
                role="note"
                data-testid="selection-integrity-note"
                className="bg-[#FFFFFF] border border-[#B38A4A]/35 rounded-xl px-6 py-5 flex items-start gap-3.5"
              >
                <ShieldCheck
                  className="w-5 h-5 text-[#B38A4A] shrink-0 mt-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p className="text-sm sm:text-[15px] text-[#102A50] font-medium leading-relaxed">
                  Nomination is free. Selection integrity is non-negotiable. The initiative reserves
                  the right to select fewer than 101 individuals if required standards are not met.
                </p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* ================================================================= */}
      {/* 2. WHO WE SEEK: 10 CATEGORIES + 8 FUTURE-BUILDING DOMAINS         */}
      {/* ================================================================= */}
      {section === 'who-we-seek' && (
        <>
          <section className="py-16 md:py-24 bg-[#FFFFFF]">
            <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-6">
              <div>
                <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                  TEN LEADERSHIP PROFILES
                </p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#102A50] tracking-tight leading-[1.2]">
                  Ten Professional Categories
                </h2>
              </div>
              <div
                data-testid="who-we-seek-10-categories"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
              >
                {WHO_SHOULD_BE_PART.map((item, idx) => (
                  <div
                    key={item.id}
                    className="bg-[#F7F5EF] border border-[#102A50]/12 hover:border-[#B38A4A]/45 transition-colors rounded-xl p-5"
                  >
                    <span className="text-xs font-serif font-bold text-[#B38A4A] tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="mt-2 font-serif text-base font-bold text-[#102A50] tracking-tight leading-snug">
                      {item.label}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 md:py-24 bg-[#F7F5EF] border-y border-[#102A50]/12">
            <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-6">
              <div>
                <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                  BHARAT@2047 FOCUS AREAS
                </p>
                <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#102A50] tracking-tight leading-[1.2]">
                  Eight Future-Building Domains
                </h2>
              </div>
              <div
                data-testid="eight-future-domains"
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
              >
                {FUTURE_BUILDING_DOMAINS.map((domain) => (
                  <article
                    key={domain.number}
                    className="bg-[#FFFFFF] border border-[#102A50]/12 hover:border-[#B38A4A]/55 rounded-xl p-6 transition-colors"
                  >
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#102A50]/10">
                      <span className="text-xs font-semibold tracking-[0.2em] text-[#B38A4A] tabular-nums">
                        DOMAIN {domain.number}
                      </span>
                      <Compass
                        className="w-4 h-4 text-[#B38A4A]"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#102A50] tracking-tight leading-[1.2]">
                      {domain.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                      {domain.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* ================================================================= */}
      {/* 3. THE XTRAORDINAIRES & STORIES & INSIGHTS: LAUNCHING SOON        */}
      {/* ================================================================= */}
      {(section === 'xtraordinaires' || section === 'stories') && (
        <section className="py-16 md:py-24 bg-[#F7F5EF] border-b border-[#102A50]/12">
          <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
            <div
              data-testid="launching-soon-preview"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-8 sm:p-11 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                  {section === 'xtraordinaires' ? (
                    <Award className="w-4 h-4 text-[#B38A4A]" strokeWidth={1.5} aria-hidden="true" />
                  ) : (
                    <BookOpen className="w-4 h-4 text-[#B38A4A]" strokeWidth={1.5} aria-hidden="true" />
                  )}
                  <span>2027 EDITION — OFFICIAL PREVIEW</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#102A50] tracking-tight leading-[1.2]">
                  2027 Edition — Cohort &amp; Stories Launching Soon
                </h2>

                <p className="text-[15.5px] sm:text-base text-[#1E293B] leading-[1.75]">
                  {section === 'xtraordinaires'
                    ? 'In keeping with our strict merit-based verification standards, the official directory of the 101 selected visionaries will be published here only after independent jury evaluation concludes on 05 March 2027.'
                    : 'Long-form profiles, leadership dialogues, institutional essays and archival narratives for the inaugural 2027 Edition Compendium will debut here once the verified cohort is officially announced on 05 March 2027.'}
                </p>

                <div className="pt-3 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('nominate', 'self')}
                    className="group inline-flex items-center gap-2 min-h-[46px] px-7 py-2.5 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] text-[#FFFFFF] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <span>Nominate Now</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('selection-framework')}
                    className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full border border-[#102A50] text-[#102A50] hover:bg-[#102A50] hover:text-[#FFFFFF] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <span>View Selection Framework</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                {section === 'stories' && (
                  <img
                    src={EDITORIAL_ASSETS.compendiumVolume}
                    alt="Bharat 101 Xtraordinaires 2027 Edition Annual Compendium preview"
                    className="w-full h-56 object-cover rounded-2xl border border-[#102A50]/12"
                  />
                )}
                <div className="bg-[#102A50] text-[#FFFFFF] rounded-2xl p-7 border border-[#B38A4A]/25 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                    <Calendar className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    <span>2027 EDITION TIMELINE</span>
                  </div>
                  <dl className="space-y-4">
                    {SCHEDULE_DATES.map((item) => (
                      <div
                        key={item.label}
                        className="pb-3.5 border-b border-[#FFFFFF]/12 last:border-b-0 last:pb-0"
                      >
                        <dt className="text-[11px] tracking-[0.16em] uppercase text-[#FFFFFF]/70">
                          {item.label}
                        </dt>
                        <dd className="mt-1 font-serif text-lg font-bold text-[#E0BE6F] tabular-nums">
                          {item.date}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* UNIFIED BOTTOM CTA STRIP — Pure White (#FFFFFF) framing Navy Plate */}
      <section className="py-16 md:py-20 bg-[#FFFFFF]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="bg-[#102A50] text-[#FFFFFF] rounded-2xl p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-[#B38A4A]/25">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                <Sparkles className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>2027 EDITION · ZERO NOMINATION FEES</span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#FFFFFF] tracking-tight leading-[1.2]">
                Be Part of Shaping Bharat@2047™
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('nominate', 'self')}
                className="group inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] text-[#FFFFFF] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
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
                onClick={() => onNavigate('nominate', 'endorse')}
                className="group inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full border border-[#FFFFFF]/40 hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#102A50] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>Endorse a Visionary</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
