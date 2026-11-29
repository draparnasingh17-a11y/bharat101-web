import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Handshake,
  Landmark,
  Megaphone,
  Users,
} from 'lucide-react';
import {AshokaWatermark} from '../components/AshokaWatermark';
import {TricolorHairline} from '../components/TricolorRule';
import {
  COLLECTIVE_SHARING_ITEMS,
  PRINCIPAL_OPPORTUNITIES,
  type PrincipalOpportunity,
  THEMATIC_WORKING_GROUPS,
} from '../data/step2Content';
import type {NominationMode, PageId} from '../utils/navigation';

interface OpportunitiesPageProps {
  onNavigate: (page: PageId, mode?: NominationMode) => void;
}

function OpportunityIcon({iconKey}: {iconKey: PrincipalOpportunity['iconKey']}) {
  const iconClass = 'w-6 h-6 text-[#B38A4A]';
  switch (iconKey) {
    case 'award':
      return <Award className={iconClass} aria-hidden="true" strokeWidth={1.5} />;
    case 'book':
      return <BookOpen className={iconClass} aria-hidden="true" strokeWidth={1.5} />;
    case 'megaphone':
      return <Megaphone className={iconClass} aria-hidden="true" strokeWidth={1.5} />;
    case 'users':
      return <Users className={iconClass} aria-hidden="true" strokeWidth={1.5} />;
    case 'handshake':
      return <Handshake className={iconClass} aria-hidden="true" strokeWidth={1.5} />;
    case 'landmark':
      return <Landmark className={iconClass} aria-hidden="true" strokeWidth={1.5} />;
  }
}

export function OpportunitiesPage({onNavigate}: OpportunitiesPageProps) {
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
                THE XTRAORDINAIRES COLLECTIVE · 2027 EDITION
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFFFFF] tracking-tight leading-[1.15]">
              The Voluntary Xtraordinaires Collective
            </h1>
            <p className="mt-4 font-sans text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#E0BE6F]">
              BEYOND RECOGNITION. TOWARDS COLLECTIVE IMPACT.
            </p>
            <p className="mt-4 text-base sm:text-lg text-[#FFFFFF]/84 max-w-[66ch] leading-[1.72]">
              Selected visionaries are invited into a voluntary cross-sector fellowship for dialogue,
              knowledge exchange, archival documentation and collaborative nation-building across six
              thematic areas.
            </p>
          </div>
        </div>
      </section>

      {/* 2. THE VOLUNTARY COLLECTIVE & SIX THEMATIC AREAS — Pure White (#FFFFFF) */}
      <section className="py-16 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Column 1: Six Thematic Areas */}
            <div className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-7 sm:p-9">
              <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                01 · SIX THEMATIC AREAS
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-[#102A50] tracking-tight leading-[1.15]">
                Thematic Working Groups
              </h2>
              <div className="w-12 h-px bg-[#B38A4A]/50 mt-4 mb-6" aria-hidden="true" />

              <ul
                data-testid="collective-thematic-areas"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                {THEMATIC_WORKING_GROUPS.map((group, idx) => (
                  <li
                    key={group}
                    className="bg-[#F7F5EF] border border-[#102A50]/12 rounded-xl px-4 py-4 flex items-baseline gap-3"
                  >
                    <span className="font-serif text-xs font-bold text-[#B38A4A] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-semibold text-[#102A50] leading-snug">
                      {group}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Voluntary Member Exchange */}
            <div className="bg-[#FFFFFF] border border-[#102A50]/12 rounded-2xl p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                  02 · VOLUNTARY MEMBER EXCHANGE
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold text-[#102A50] tracking-tight leading-[1.15]">
                  What Members May Share
                </h2>
                <div className="w-12 h-px bg-[#B38A4A]/50 mt-4 mb-6" aria-hidden="true" />

                <ul className="divide-y divide-[#102A50]/12">
                  {COLLECTIVE_SHARING_ITEMS.map((item) => (
                    <li
                      key={item}
                      className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3 text-[15px] text-[#222222]/85 leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 mt-1 text-[#B38A4A] shrink-0"
                        aria-hidden="true"
                        strokeWidth={1.5}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 pt-5 border-t border-[#102A50]/12 text-sm italic font-serif text-[#4B5563]">
                Participation in the Xtraordinaires Collective is completely voluntary and guided by
                relevance, mutual interest and availability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIX PRINCIPAL OPPORTUNITIES — Warm Ivory (#F7F5EF) */}
      <section className="py-16 md:py-24 bg-[#F7F5EF] border-y border-[#102A50]/12">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-10">
          <div>
            <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
              RECOGNITION &amp; PRIVILEGES
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#102A50] tracking-tight leading-[1.15]">
              Six Principal Opportunities for the 2027 Cohort
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRINCIPAL_OPPORTUNITIES.map((item) => (
              <article
                key={item.number}
                className="bg-[#FFFFFF] border border-[#102A50]/12 hover:border-[#B38A4A]/55 rounded-2xl p-7 transition-colors"
              >
                <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#102A50]/10">
                  <OpportunityIcon iconKey={item.iconKey} />
                  <span className="font-serif text-lg font-bold text-[#B38A4A] tabular-nums">
                    {item.number}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#102A50] tracking-tight leading-[1.2]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#4B5563] leading-[1.72]">{item.description}</p>
              </article>
            ))}
          </div>

          {/* Important Disclaimer Box — Clean All-Around Hairline */}
          <div
            role="note"
            className="bg-[#FFFFFF] border border-[#B38A4A]/35 rounded-xl px-6 py-5"
          >
            <p className="text-sm sm:text-[15px] text-[#222222]/85 leading-relaxed">
              <strong className="font-semibold text-[#102A50]">Important:</strong> Membership in the
              voluntary Xtraordinaires Collective does not guarantee funding, investment, commercial
              contracts, media coverage or government/institutional appointments.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Dual CTA — Pure White (#FFFFFF) */}
      <section className="py-16 md:py-20 bg-[#FFFFFF]">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="bg-[#102A50] text-[#FFFFFF] rounded-2xl p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-[#B38A4A]/25">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#FFFFFF] tracking-tight leading-[1.15]">
                Join or Endorse a Visionary for the 2027 Collective
              </h2>
              <p className="mt-1.5 text-sm text-[#FFFFFF]/80">
                Self-nominations and third-party endorsements welcome · Zero nomination fees.
              </p>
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
