import {ArrowRight} from 'lucide-react';
import {AshokaWatermark} from '../components/AshokaWatermark';
import {EditorialImage} from '../components/EditorialImage';
import {TricolorHairline} from '../components/TricolorRule';
import {ABOUT_PURPOSES, EDITORIAL_ASSETS, PHILOSOPHY_TENETS} from '../data/content';
import type {PageId} from '../utils/navigation';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div className="bg-[#FFFFFF]">
      {/* PAGE HERO / TITLE */}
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
                ABOUT THE INITIATIVE
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#FFFFFF] tracking-tight leading-[1.15]">
              DISCOVERING THE PEOPLE SHAPING BHARAT@2047
            </h1>
            <p className="mt-5 text-xs sm:text-sm font-sans font-medium tracking-[0.2em] uppercase text-[#FFFFFF]/75">
              A National Initiative by MANSOPHY · 2027 Edition
            </p>
          </div>
        </div>
      </section>

      {/* EDITORIAL INTRO & ARCHITECTURAL PLATE — Pure White (#FFFFFF) */}
      <section className="py-16 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5 text-[15.5px] sm:text-base text-[#222222]/90 leading-[1.82]">
              <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                AN ANNUAL NATIONAL RECOGNITION PLATFORM
              </p>
              <p className="first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:text-[#102A50] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                India&apos;s future will be shaped by individuals whose work creates value beyond
                personal achievement.
              </p>
              <p>
                <strong className="font-semibold text-[#102A50]">
                  BHARAT 101 XTRAORDINAIRES
                </strong>{' '}
                is an annual initiative to discover and recognise 101 extraordinary Indians whose
                leadership, enterprises, innovations, knowledge and developmental contributions are
                influencing and shaping the future of Bharat.
              </p>
              <div className="pt-5 border-t border-[#102A50]/12 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs tracking-[0.16em] uppercase text-[#4B5563]">
                <span>A National Initiative by MANSOPHY</span>
                <span aria-hidden="true" className="text-[#B38A4A]">
                  ·
                </span>
                <span>2027 Edition</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <EditorialImage
                src={EDITORIAL_ASSETS.conclaveCourtyard}
                alt="Sunlit sandstone courtyard and architectural colonnade evoking national institutional leadership and dialogue"
                aspectClass="aspect-[16/10]"
                caption="Institutional Dialogue & National Stewardship — Convening builders, thinkers and changemakers committed to Bharat@2047."
              />
            </div>
          </div>
        </div>
      </section>

      {/* THREE INTERCONNECTED PURPOSES — Warm Ivory (#F7F5EF) */}
      <section className="py-16 md:py-24 bg-[#F7F5EF] border-y border-[#102A50]/12">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
              STRUCTURAL MANDATE
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-[#102A50] tracking-tight leading-[1.15]">
              Three Interconnected Purposes
            </h2>
            <div className="mt-5">
              <TricolorHairline variant="editorial" />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {ABOUT_PURPOSES.map((purpose) => (
              <article
                key={purpose.title}
                className="bg-[#FFFFFF] border border-[#102A50]/12 hover:border-[#B38A4A]/50 transition-colors p-8 sm:p-9 flex flex-col"
              >
                <span className="font-serif text-3xl font-semibold text-[#B38A4A] tabular-nums">
                  {purpose.number}
                </span>
                <div className="w-10 h-px bg-[#B38A4A]/35 my-5" aria-hidden="true" />
                <h3 className="font-serif text-xl font-bold text-[#102A50] tracking-tight leading-[1.15]">
                  {purpose.title}
                </h3>
                <p className="mt-4 text-[15px] text-[#4B5563] leading-[1.78]">
                  {purpose.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUR VISION & OUR MISSION — Pure White (#FFFFFF) */}
      <section className="py-16 md:py-24 bg-[#FFFFFF]">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div className="pt-8 border-t border-[#B38A4A]/40">
              <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                01 · INSTITUTIONAL DIRECTION
              </p>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-[#102A50] tracking-tight leading-[1.15]">
                OUR VISION
              </h2>
              <p className="mt-5 font-serif text-lg sm:text-xl text-[#222222]/90 leading-[1.7]">
                To become a distinguished national platform celebrating extraordinary Indian
                contributors and encouraging collaborative leadership for a better future.
              </p>
            </div>

            <div className="pt-8 border-t border-[#102A50]/20">
              <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                02 · CORE COMMITMENT
              </p>
              <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-[#102A50] tracking-tight leading-[1.15]">
                OUR MISSION
              </h2>
              <p className="mt-5 font-serif text-lg sm:text-xl text-[#222222]/90 leading-[1.7]">
                To discover, recognise, document, amplify and connect individuals whose work
                contributes meaningfully to India&apos;s progress and human development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR PHILOSOPHY — EDITORIAL MANIFESTO BLOCK */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-[#102A50] text-[#FFFFFF]">
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <AshokaWatermark className="w-[460px] h-[460px] sm:w-[540px] sm:h-[540px] text-[#F7F5EF] opacity-[0.045]" />
        </div>
        <div className="relative max-w-[1000px] mx-auto px-5 sm:px-8">
          <div className="border border-[#B38A4A]/25 px-6 py-12 sm:px-12 sm:py-16 lg:px-16 bg-[#0B1E3B]/60">
            <div className="text-center">
              <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-[#B38A4A]">
                GUIDING ETHOS
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-[#FFFFFF] tracking-tight leading-[1.15]">
                OUR PHILOSOPHY
              </h2>
              <div className="mt-6 flex justify-center">
                <TricolorHairline variant="centered" onDark />
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 max-w-2xl mx-auto">
              {PHILOSOPHY_TENETS.map((tenet, index) => (
                <div
                  key={tenet}
                  className="py-5 border-b border-[#FFFFFF]/12 flex items-baseline gap-4"
                >
                  <span className="font-serif text-xs tracking-[0.2em] text-[#B38A4A] tabular-nums shrink-0">
                    0{index + 1}
                  </span>
                  <p className="font-serif text-xl sm:text-2xl text-[#FFFFFF] tracking-tight leading-snug">
                    {tenet}
                  </p>
                </div>
              ))}
            </div>

            {/* Highlighted Closing Line */}
            <div className="mt-12 pt-10 border-t border-[#B38A4A]/30 text-center">
              <p className="font-serif italic text-2xl sm:text-3xl text-[#E0BE6F] leading-[1.4] max-w-2xl mx-auto">
                &ldquo;Recognition is the beginning. Collective impact is the purpose.&rdquo;
              </p>
            </div>
          </div>

          {/* Forward Navigation Actions */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('nominate')}
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 py-3.5 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] text-[#FFFFFF] text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap transition-colors duration-150 cursor-pointer"
            >
              <span>NOMINATE A VISIONARY</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('opportunities')}
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[48px] px-8 py-3.5 rounded-full border border-[#FFFFFF]/35 hover:border-[#B38A4A] text-[#FFFFFF] text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap transition-colors duration-150 cursor-pointer"
            >
              RECOGNITION &amp; OPPORTUNITIES
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
