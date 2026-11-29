import {
  ArrowRight,
  BookOpen,
  Cpu,
  GraduationCap,
  HeartPulse,
  Landmark,
  Microscope,
  Play,
  Rocket,
  TrendingUp,
  Users,
  Video,
} from 'lucide-react';
import {BrandMark} from '../components/BrandMark';
import {
  OFFICIAL_CONTACTS,
  WHO_SHOULD_BE_PART,
  WHY_JOIN_ITEMS,
  type WhoShouldBePartItem,
  type WhyJoinItem,
} from '../data/content';
import type {NominationMode, PageId} from '../utils/navigation';

// Transparent PNG cutout of Indian visionaries (swap URL here anytime)
const HERO_IMAGE_URL =
  '/assets/aistudio/file_00000000bb18821184eb1cf16e7b8c6d_ca929002.png';

interface HomePageProps {
  onNavigate: (page: PageId, mode?: NominationMode) => void;
}

/**
 * Subtle waving Indian tricolor ribbon with Ashoka Chakra positioned at the top-left of the Hero.
 */
function TopLeftTricolorWave() {
  const spokes = Array.from({length: 24}, (_, i) => i * 15);
  return (
    <svg
      viewBox="0 0 260 280"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none select-none absolute -top-5 -left-5 sm:-top-2 sm:-left-4 w-[88px] sm:w-[144px] lg:w-[172px] xl:w-[190px] h-auto z-10 opacity-90"
    >
      <defs>
        <linearGradient id="saffronWave" x1="0" y1="0" x2="210" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F58220" />
          <stop offset="72%" stopColor="#FF9933" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#FF9933" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="whiteWave" x1="0" y1="55" x2="215" y2="175" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="76%" stopColor="#F7F5EF" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#F7F5EF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="greenWave" x1="0" y1="115" x2="195" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#138808" stopOpacity="0.88" />
          <stop offset="68%" stopColor="#1E9622" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#138808" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path
        d="M-10 0 C55 24, 128 74, 224 146 L192 178 C114 114, 52 72, -10 56 Z"
        fill="url(#saffronWave)"
      />
      <path
        d="M-10 54 C52 70, 114 112, 198 180 L166 220 C95 162, 42 128, -10 116 Z"
        fill="url(#whiteWave)"
      />
      <path
        d="M-10 114 C42 126, 94 158, 168 218 L142 252 C78 202, 34 176, -10 168 Z"
        fill="url(#greenWave)"
      />

      <g transform="translate(60, 118)">
        <circle cx="0" cy="0" r="34" fill="#FFFFFF" fillOpacity="0.6" stroke="#102A50" strokeWidth="2.6" />
        <circle cx="0" cy="0" r="29" stroke="#102A50" strokeWidth="1" strokeOpacity="0.65" />
        <circle cx="0" cy="0" r="5" fill="#102A50" />
        {spokes.map((deg) => (
          <line
            key={deg}
            x1="0"
            y1="-29"
            x2="0"
            y2="-6"
            stroke="#102A50"
            strokeWidth="1.3"
            transform={`rotate(${deg})`}
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * Refined thin-stroke Antique Gold line icons for the 10-item "Who Should Be Part?" row.
 */
function AudienceIcon({iconKey}: {iconKey: WhoShouldBePartItem['iconKey']}) {
  const iconClass =
    'w-7 h-7 sm:w-8 sm:h-8 text-[#B38A4A] group-hover:text-[#102A50] transition-colors duration-150';
  switch (iconKey) {
    case 'founders':
      return <Rocket className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'doctors':
      return <HeartPulse className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'scientists':
      return <Microscope className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'technocrats':
      return <Cpu className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'bureaucrats':
      return <Landmark className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'educators':
      return <GraduationCap className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'professionals':
      return <TrendingUp className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'social':
      return <Users className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'creators':
      return <Video className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
    case 'culture':
      return <BookOpen className={iconClass} strokeWidth={1.5} aria-hidden="true" />;
  }
}

/**
 * Refined thin-stroke Antique Gold emblem icons for the 4-item "Why Join?" strip.
 */
function WhyJoinIcon({iconKey}: {iconKey: WhyJoinItem['iconKey']}) {
  switch (iconKey) {
    case 'recognition':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="w-10 h-10 shrink-0">
          <path
            d="M24 14.5l2.4 5 5.5.8-4 3.9.9 5.5-4.8-2.6-4.8 2.6.9-5.5-4-3.9 5.5-.8 2.4-5Z"
            stroke="#B38A4A"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M15 38c-5.5-3.2-9-9.1-9-15.8 0-4.4 1.6-8.4 4.3-11.5M33 38c5.5-3.2 9-9.1 9-15.8 0-4.4-1.6-8.4-4.3-11.5"
            stroke="#B38A4A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M9.5 19.5l3.2 1.6M8.5 25.5l3.6.7M11 31.5l3.5-.5M38.5 19.5l-3.2 1.6M39.5 25.5l-3.6.7M37 31.5l-3.5-.5"
            stroke="#B38A4A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M18 39.5h12" stroke="#B38A4A" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'showcase':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="w-10 h-10 shrink-0">
          <rect x="9" y="29" width="5.5" height="9" rx="0.75" stroke="#B38A4A" strokeWidth="1.5" />
          <rect x="17.5" y="24" width="5.5" height="14" rx="0.75" stroke="#B38A4A" strokeWidth="1.5" />
          <rect x="26" y="19" width="5.5" height="19" rx="0.75" stroke="#B38A4A" strokeWidth="1.5" />
          <rect x="34.5" y="14" width="5.5" height="24" rx="0.75" stroke="#B38A4A" strokeWidth="1.5" />
          <path
            d="M9 22 C17 20, 25 15, 36 8"
            stroke="#B38A4A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M31 7.5H36.5V13"
            stroke="#B38A4A"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'network':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="w-10 h-10 shrink-0">
          <line x1="24" y1="19" x2="24" y2="13.5" stroke="#B38A4A" strokeWidth="1.5" />
          <line x1="19.3" y1="22.5" x2="14.2" y2="20.4" stroke="#B38A4A" strokeWidth="1.5" />
          <line x1="28.6" y1="25.8" x2="33.8" y2="28" stroke="#B38A4A" strokeWidth="1.5" />
          <line x1="20.6" y1="27.6" x2="15" y2="33.2" stroke="#B38A4A" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="5" stroke="#B38A4A" strokeWidth="1.5" />
          <circle cx="24" cy="10" r="3.5" stroke="#B38A4A" strokeWidth="1.5" />
          <circle cx="11" cy="19" r="3.3" stroke="#B38A4A" strokeWidth="1.5" />
          <circle cx="37.5" cy="29.5" r="3.8" stroke="#B38A4A" strokeWidth="1.5" />
          <circle cx="12.5" cy="36" r="3.5" stroke="#B38A4A" strokeWidth="1.5" />
        </svg>
      );
    case 'dialogues':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="w-10 h-10 shrink-0">
          <rect x="9" y="10" width="28" height="7.5" rx="1.5" stroke="#B38A4A" strokeWidth="1.5" />
          <rect x="11" y="20" width="28" height="7.5" rx="1.5" stroke="#B38A4A" strokeWidth="1.5" />
          <rect x="9" y="30" width="28" height="7.5" rx="1.5" stroke="#B38A4A" strokeWidth="1.5" />
          <path
            d="M15 13.7h11M17 23.7h11M15 33.7h11"
            stroke="#B38A4A"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

/**
 * ManSophy emblem crest matching the bottom curator attribution strip.
 */
function ManSophyMonogram() {
  return (
    <svg viewBox="0 0 56 56" fill="none" aria-hidden="true" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0">
      <circle cx="28" cy="28" r="24" stroke="#102A50" strokeWidth="2.4" />
      <circle cx="28" cy="28" r="19.5" stroke="#B38A4A" strokeWidth="1.2" />
      <path
        d="M16 37V19.5L24.5 29L33 19.5V37"
        stroke="#102A50"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M34.5 22.5C37.5 20.5 41.5 22 41 25.5C40.5 28.5 34.5 29 35 32.5C35.5 35.8 39.8 36.5 42.5 34"
        stroke="#B38A4A"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HomePage({onNavigate}: HomePageProps) {
  return (
    <div className="bg-[#FFFFFF]">
      {/* ===================================================================== */}
      {/* 1. HERO SECTION — Flat Warm Ivory (#F7F5EF) + Transparent PNG Cutout  */}
      {/* ===================================================================== */}
      <section data-testid="home-hero" className="relative overflow-hidden bg-[#F7F5EF]">
        {/* Top-Left Subtle Tricolor Ribbon & Ashoka Chakra */}
        <TopLeftTricolorWave />

        <div className="relative z-20 max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10 pt-14 sm:pt-14 lg:pt-14 pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-end">
            {/* LEFT COLUMN: Brand Title, Headline, Tagline, Paragraph, Dual CTAs & Explore Link */}
            <div className="lg:col-span-5 xl:col-span-5 lg:pl-14 xl:pl-20 pt-5 sm:pt-4 lg:pt-2 pb-2 lg:pb-24 xl:pb-28">
              <div className="flex justify-start">
                <BrandMark size="hero" theme="light" />
              </div>

              <h1 className="mt-7 font-serif font-bold text-[#102A50] tracking-tight leading-[1.2]">
                <span className="block text-[1.42rem] sm:text-[1.68rem] xl:text-[1.85rem] uppercase tracking-[0.01em]">
                  101 Indian Visionaries
                </span>
                <span className="block mt-1 text-[1.26rem] sm:text-[1.5rem] xl:text-[1.64rem] uppercase tracking-[0.01em] text-[#102A50]">
                  Influencing, Shaping &amp; Building{' '}
                  <span className="inline-block normal-case font-serif italic font-bold text-[1.45rem] sm:text-[1.72rem] xl:text-[1.88rem] text-[#B38A4A] whitespace-nowrap tracking-tight">
                    Bharat@2047™
                  </span>
                </span>
              </h1>

              <p className="mt-4 font-serif italic font-semibold text-[16px] sm:text-[17px] text-[#102A50] leading-[1.45]">
                Inspiring Stories. Innovative Ventures. Impacting Humanity.
              </p>

              <p className="mt-3.5 text-[15.5px] sm:text-[16px] font-normal text-[#1E293B] leading-[1.72] max-w-[48ch]">
                A national initiative to discover, recognise and connect extraordinary Indians whose
                work, ideas and leadership are helping build a future-ready Bharat.
              </p>

              {/* Two Side-by-Side Solid Tactile Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-3.5">
                <button
                  type="button"
                  data-testid="hero-nominate-yourself"
                  onClick={() => onNavigate('nominate', 'self')}
                  className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#B38A4A] hover:bg-[#9B753B] text-[#FFFFFF] text-[13.5px] sm:text-[14px] font-semibold tracking-[0.01em] whitespace-nowrap transition-colors duration-150 cursor-pointer"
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
                  data-testid="hero-endorse-visionary"
                  onClick={() => onNavigate('nominate', 'endorse')}
                  className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#FFFFFF] hover:bg-[#102A50] text-[#102A50] hover:text-[#FFFFFF] border border-[#102A50] text-[13.5px] sm:text-[14px] font-semibold tracking-[0.01em] whitespace-nowrap transition-colors duration-150 cursor-pointer"
                >
                  <span>Endorse a Visionary</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {/* Explore the Initiative Link */}
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="group inline-flex items-center gap-2.5 text-[13.5px] sm:text-[14px] font-semibold text-[#102A50] hover:text-[#B38A4A] transition-colors cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-full border border-[#102A50] group-hover:border-[#B38A4A] flex items-center justify-center transition-colors">
                    <Play className="w-3 h-3 fill-current ml-0.5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="underline underline-offset-4 decoration-[#102A50]/50 group-hover:decoration-[#B38A4A]">
                    Explore the Initiative
                  </span>
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN: Seamless Transparent PNG Visionaries Cutout Blending Into Gold Curve */}
            <div className="lg:col-span-7 xl:col-span-7 relative flex items-end justify-center lg:justify-end self-end">
              <div className="relative w-full lg:-ml-8 lg:-mr-6 xl:-ml-12 xl:-mr-8 pb-4 sm:pb-6 lg:pb-8">
                <img
                  src={HERO_IMAGE_URL}
                  alt="Diverse Indian visionaries including doctors, scientists, entrepreneurs, educators, and engineers shaping Bharat@2047"
                  referrerPolicy="no-referrer"
                  data-testid="hero-visionaries-png"
                  className="w-full h-auto bg-transparent border-0 shadow-none object-contain object-bottom select-none block [mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_82%,transparent_100%)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Sleek Curved Gold Silk Ribbon Flowing Along the Bottom Edge of the Hero */}
        <div className="relative z-30 w-full -mt-10 sm:-mt-14 lg:-mt-20 pointer-events-none select-none">
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="w-full h-[54px] sm:h-[76px] lg:h-[94px] block"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="heroGoldRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E6D5A9" stopOpacity="0.45" />
                <stop offset="30%" stopColor="#D4B264" stopOpacity="0.9" />
                <stop offset="70%" stopColor="#B38A4A" />
                <stop offset="100%" stopColor="#C8A252" />
              </linearGradient>
              <linearGradient id="heroChampagneMist" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EFE8D6" stopOpacity="0.7" />
                <stop offset="50%" stopColor="#F5EFE1" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#E9DDBF" stopOpacity="0.7" />
              </linearGradient>
            </defs>
            <path
              d="M0 54 C280 94, 620 42, 980 68 C1180 82, 1340 44, 1440 20 L1440 120 L0 120 Z"
              fill="url(#heroChampagneMist)"
            />
            <path
              d="M0 78 C310 112, 650 56, 1020 76 C1210 86, 1345 48, 1440 14 L1440 34 C1335 70, 1200 100, 1010 90 C645 70, 310 118, 0 88 Z"
              fill="url(#heroGoldRibbon)"
            />
            <path
              d="M0 88 C310 118, 645 70, 1010 90 C1200 100, 1335 70, 1440 34 L1440 120 L0 120 Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. SECTION: "Who Should Be Part?" — Pure White (#FFFFFF)              */}
      {/* ===================================================================== */}
      <section
        data-testid="home-who-should-be-part"
        className="bg-[#FFFFFF] py-16 md:py-24"
      >
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          {/* Centered Editorial Heading with crisp hairlines */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-10 sm:mb-14">
            <span
              className="hidden sm:block h-px w-20 md:w-40 bg-[#B38A4A]/35"
              aria-hidden="true"
            />
            <h2 className="font-serif font-bold text-[1.75rem] sm:text-[2.15rem] text-[#102A50] text-center tracking-tight leading-[1.15]">
              Who Should Be Part?
            </h2>
            <span
              className="hidden sm:block h-px w-20 md:w-40 bg-[#B38A4A]/35"
              aria-hidden="true"
            />
          </div>

          {/* 10-Item Minimal Icon Grid — Zero Bulky Circular Backgrounds */}
          <div className="grid grid-cols-2 sm:grid-cols-5 xl:grid-cols-10 gap-y-8 xl:gap-y-0">
            {WHO_SHOULD_BE_PART.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('who-we-seek')}
                className={`group flex flex-col items-center text-center px-3 py-2 transition-colors duration-150 cursor-pointer ${
                  idx !== 0 ? 'xl:border-l xl:border-[#102A50]/12' : ''
                }`}
              >
                <div className="h-9 flex items-center justify-center">
                  <AudienceIcon iconKey={item.iconKey} />
                </div>
                <span className="mt-3 text-[12px] sm:text-[12.5px] font-semibold text-[#102A50] group-hover:text-[#B38A4A] leading-[1.35] transition-colors">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. SECTION: "Why Join?" — Warm Ivory (#F7F5EF) + Crisp Hairline Card  */}
      {/* ===================================================================== */}
      <section
        data-testid="home-why-join"
        className="bg-[#F7F5EF] border-t border-[#102A50]/12 py-16 md:py-24"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
          <div className="relative pt-5">
            {/* Centered Solid Deep Navy Pill Heading */}
            <div className="flex justify-center relative z-10 -mb-5">
              <div className="inline-flex items-center justify-center px-8 py-2 rounded-full bg-[#102A50] text-[#FFFFFF]">
                <h2 className="font-serif font-bold text-[1.25rem] sm:text-[1.4rem] tracking-tight leading-[1.15]">
                  Why Join?
                </h2>
              </div>
            </div>

            {/* Flat Editorial Pure White Container with 1px Hairline Border */}
            <div className="rounded-2xl bg-[#FFFFFF] border border-[#B38A4A]/25 px-6 sm:px-8 pt-12 pb-8 sm:pt-12 sm:pb-9">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-0">
                {WHY_JOIN_ITEMS.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-4 lg:px-6 first:lg:pl-2 last:lg:pr-2 ${
                      idx !== 0 ? 'lg:border-l lg:border-[#102A50]/12' : ''
                    }`}
                  >
                    <WhyJoinIcon iconKey={item.iconKey} />
                    <p className="text-[13.5px] sm:text-[14px] font-semibold text-[#102A50] leading-[1.4]">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. DARK NAVY WAVE CTA BANNER (#102A50)                                */}
      {/* ===================================================================== */}
      <section data-testid="home-navy-cta-banner" className="relative bg-[#F7F5EF] overflow-hidden">
        <div className="relative max-w-[1440px] mx-auto">
          <svg
            viewBox="0 0 1440 128"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none"
          >
            <path
              d="M0 128 C70 116, 105 32, 195 16 C310 -4, 1130 -4, 1245 16 C1335 32, 1370 116, 1440 128 Z"
              fill="#102A50"
            />
          </svg>

          <div className="relative z-10 bg-[#102A50] sm:bg-transparent px-5 sm:px-16 md:px-24 pt-9 pb-8 sm:pt-10 sm:pb-8 text-center">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] sm:text-[15.5px] lg:text-[17px] font-sans font-bold tracking-[0.14em] uppercase text-[#FFFFFF]">
              <button
                type="button"
                onClick={() => onNavigate('nominate', 'self')}
                className="hover:text-[#E2C275] transition-colors cursor-pointer"
              >
                NOMINATE YOURSELF
              </button>
              <span className="text-[#B38A4A]" aria-hidden="true">
                •
              </span>
              <button
                type="button"
                onClick={() => onNavigate('nominate', 'endorse')}
                className="hover:text-[#E2C275] transition-colors cursor-pointer"
              >
                ENDORSE A VISIONARY
              </button>
              <span className="text-[#B38A4A]" aria-hidden="true">
                •
              </span>
              <button
                type="button"
                onClick={() => onNavigate('opportunities')}
                className="hover:text-[#E2C275] transition-colors cursor-pointer"
              >
                JOIN THE MOVEMENT
              </button>
            </div>

            <p className="mt-2.5 text-[12.5px] sm:text-[14px] text-[#FFFFFF]/88 font-normal leading-relaxed">
              Self-nominations and third-party endorsements welcome. No nomination fee. Merit-based
              selection.
            </p>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. CURATOR ATTRIBUTION STRIP (Pure White Bar — ManSophy®)             */}
      {/* ===================================================================== */}
      <section
        data-testid="home-curator-strip"
        className="bg-[#FFFFFF] border-t border-[#102A50]/12 py-10 sm:py-12"
      >
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Left: MANSOPHY® Monogram + Tagline */}
            <div className="flex items-center gap-3.5">
              <ManSophyMonogram />
              <div className="leading-none">
                <div className="flex items-start">
                  <span className="font-sans font-extrabold tracking-[0.06em] text-[1.45rem] sm:text-[1.65rem] text-[#102A50]">
                    MAN
                  </span>
                  <span className="font-sans font-extrabold tracking-[0.06em] text-[1.45rem] sm:text-[1.65rem] text-[#B38A4A]">
                    SOPHY
                  </span>
                  <span className="text-[11px] font-bold text-[#102A50] ml-0.5 mt-0.5">®</span>
                </div>
                <p className="mt-1 text-[8.5px] sm:text-[9.5px] font-sans font-bold tracking-[0.12em] uppercase text-[#102A50]/85">
                  WISDOM FROM HUMANITY. WISDOM FOR HUMANITY.
                </p>
              </div>
            </div>

            {/* Center: Vertical Hairline + Italic Navy Text */}
            <div className="flex items-center gap-6">
              <span
                className="hidden md:block h-10 w-px bg-[#B38A4A]/35"
                aria-hidden="true"
              />
              <p className="font-serif italic text-[17px] sm:text-[19px] text-[#102A50] text-center">
                A Curated Initiative by ManSophy
              </p>
            </div>

            {/* Right: Solid Deep Navy Tactile CTA */}
            <a
              href={OFFICIAL_CONTACTS.mansophyUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="explore-mansophy-link"
              className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-7 py-2.5 rounded-full bg-[#102A50] hover:bg-[#0B1E3B] text-[#FFFFFF] text-[13.5px] font-semibold whitespace-nowrap transition-colors duration-150"
            >
              <span>Explore ManSophy</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
