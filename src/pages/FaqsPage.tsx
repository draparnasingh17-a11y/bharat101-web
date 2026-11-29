import {ArrowRight} from 'lucide-react';
import {AshokaWatermark} from '../components/AshokaWatermark';
import {FaqAccordion} from '../components/FaqAccordion';
import {TricolorHairline} from '../components/TricolorRule';
import type {NominationMode, PageId} from '../utils/navigation';

interface FaqsPageProps {
  onNavigate: (page: PageId, mode?: NominationMode) => void;
}

export function FaqsPage({onNavigate}: FaqsPageProps) {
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
        <div className="relative max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-3 mb-5">
              <TricolorHairline variant="editorial" onDark />
              <span className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                2027 EDITION · INFORMATION DESK
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFFFFF] tracking-tight leading-[1.15]">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#FFFFFF]/84 max-w-[64ch] leading-[1.72]">
              Clear guidance on self-nominations, third-party endorsements, zero nomination fees,
              evaluation weightage, and optional community participation.
            </p>
          </div>
        </div>
      </section>

      {/* SEARCHABLE 18 V2 FAQs */}
      <section className="bg-[#F7F5EF] py-16 md:py-24">
        <div className="max-w-[960px] mx-auto px-5 sm:px-8">
          <FaqAccordion />

          <div className="mt-12 bg-[#102A50] text-[#FFFFFF] border border-[#B38A4A]/25 rounded-2xl p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                STILL HAVE A QUESTION?
              </p>
              <p className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#FFFFFF] tracking-tight leading-[1.15]">
                Reach the BHARAT 101 XTRAORDINAIRES™ Secretariat
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full border border-[#FFFFFF]/35 hover:bg-[#FFFFFF] text-[#FFFFFF] hover:text-[#102A50] text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-150 cursor-pointer"
              >
                Contact Page
              </button>
              <button
                type="button"
                onClick={() => onNavigate('nominate', 'self')}
                className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] text-[#FFFFFF] text-xs font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-colors duration-150 cursor-pointer"
              >
                <span>Nominate Now</span>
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
