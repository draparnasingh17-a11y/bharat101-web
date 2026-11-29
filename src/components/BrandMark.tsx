// Official uploaded transparent PNG brand logo (Navbar, Hero, and Footer):
export const BRAND_LOGO_URL =
  '/assets/aistudio/file_00000000f31482119a572a842224fb61_a611f215.png';

interface BrandMarkProps {
  size?: 'header' | 'hero' | 'footer';
  theme?: 'light' | 'dark';
  className?: string;
}

/**
 * Crisp 24-spoke Ashoka Chakra emblem centered optically as the "0" inside "101".
 */
function AshokaZeroChakra({
  className = 'w-[0.76em] h-[0.76em]',
  strokeColor = '#102A50',
}: {
  className?: string;
  strokeColor?: string;
}) {
  const spokes = Array.from({length: 24}, (_, idx) => idx * 15);
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      <circle cx="32" cy="32" r="27.5" stroke={strokeColor} strokeWidth="3.6" />
      <circle cx="32" cy="32" r="22.8" stroke={strokeColor} strokeWidth="1.2" opacity="0.85" />
      <circle cx="32" cy="32" r="5.2" fill={strokeColor} />
      {spokes.map((angle) => (
        <line
          key={angle}
          x1="32"
          y1="9.2"
          x2="32"
          y2="26.8"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
          transform={`rotate(${angle} 32 32)`}
        />
      ))}
    </svg>
  );
}

export function BrandMark({size = 'header', theme = 'light', className = ''}: BrandMarkProps) {
  const isDark = theme === 'dark';
  const isHero = size === 'hero';
  const isFooter = size === 'footer';

  if (BRAND_LOGO_URL.trim()) {
    const imgSizeClass = isHero
      ? 'w-full max-w-[290px] sm:max-w-[370px] lg:max-w-[430px] h-auto'
      : isFooter
        ? 'h-11 sm:h-12 w-auto'
        : 'h-9 sm:h-11 xl:h-[52px] w-auto';

    return (
      <div
        data-testid={`brand-mark-${size}`}
        className={`inline-flex items-center select-none ${
          isDark
            ? 'bg-[#FFFFFF] px-4 py-2.5 rounded-lg border border-[#B38A4A]/35'
            : 'bg-transparent'
        } ${className}`}
      >
        <img
          src={BRAND_LOGO_URL}
          alt="BHARAT 101 XTRAORDINAIRES — 2027 EDITION"
          referrerPolicy="no-referrer"
          className={`${imgSizeClass} object-contain bg-transparent border-0 shadow-none block`}
        />
      </div>
    );
  }

  const primaryText = isDark ? 'text-[#FFFFFF]' : 'text-[#102A50]';
  const goldText = isDark ? 'text-[#E0BE6F]' : 'text-[#B38A4A]';
  const chakraColor = isDark ? '#E0BE6F' : '#102A50';
  const editionText = isDark ? 'text-[#FFFFFF]/82' : 'text-[#102A50]/85';
  const ruleBg = isDark ? 'bg-[#E0BE6F]/55' : 'bg-[#B38A4A]/65';

  if (isHero) {
    return (
      <div
        data-testid="brand-mark-hero"
        className={`inline-flex flex-col items-center text-center select-none ${className}`}
        aria-label="BHARAT 101 XTRAORDINAIRES — 2027 EDITION"
      >
        {/* Line 1: BHARAT 101 */}
        <div className="flex items-center justify-center gap-2 sm:gap-2.5 leading-none">
          <span
            className={`font-brand font-bold tracking-[0.06em] text-[2rem] sm:text-[2.6rem] lg:text-[2.95rem] ${primaryText}`}
          >
            BHARAT
          </span>
          <span
            aria-label="101"
            className={`inline-flex items-center justify-center font-brand font-bold text-[2rem] sm:text-[2.6rem] lg:text-[2.95rem] leading-none ${goldText}`}
          >
            <span>1</span>
            <AshokaZeroChakra
              className="w-[0.76em] h-[0.76em] mx-[0.04em] -translate-y-[0.03em]"
              strokeColor={chakraColor}
            />
            <span>1</span>
          </span>
        </div>

        {/* Line 2: XTRAORDINAIRES™ (Unbroken, properly aligned) */}
        <div className="mt-1.5 sm:mt-2 flex items-start justify-center leading-none">
          <span
            className={`font-brand font-bold tracking-[0.08em] text-[1.15rem] sm:text-[1.48rem] lg:text-[1.68rem] ${goldText}`}
          >
            XTRAORDINAIRES
          </span>
          <span
            className={`font-inter font-bold text-[9px] sm:text-[11px] ml-0.5 -mt-0.5 ${primaryText}`}
          >
            ™
          </span>
        </div>

        {/* Line 3: — 2027 EDITION — */}
        <div className="mt-2.5 sm:mt-3 w-full flex items-center justify-center gap-3">
          <span className={`h-px flex-1 max-w-[64px] ${ruleBg}`} aria-hidden="true" />
          <span
            className={`font-inter font-semibold tracking-[0.26em] text-[10px] sm:text-[11.5px] uppercase whitespace-nowrap ${editionText}`}
          >
            2027 EDITION
          </span>
          <span className={`h-px flex-1 max-w-[64px] ${ruleBg}`} aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid={`brand-mark-${size}`}
      className={`inline-flex flex-col items-center text-center select-none ${className}`}
      aria-label="BHARAT 101 XTRAORDINAIRES — 2027 EDITION"
    >
      {/* Line 1: BHARAT 101 */}
      <div className="flex items-center justify-center gap-1 sm:gap-1.5 leading-none">
        <span
          className={`font-brand font-bold tracking-[0.055em] ${
            isFooter ? 'text-[1.28rem]' : 'text-[1.02rem] sm:text-[1.18rem]'
          } ${primaryText}`}
        >
          BHARAT
        </span>
        <span
          aria-label="101"
          className={`inline-flex items-center justify-center font-brand font-bold leading-none ${
            isFooter ? 'text-[1.28rem]' : 'text-[1.02rem] sm:text-[1.18rem]'
          } ${goldText}`}
        >
          <span>1</span>
          <AshokaZeroChakra
            className="w-[0.76em] h-[0.76em] mx-[0.04em] -translate-y-[0.03em]"
            strokeColor={chakraColor}
          />
          <span>1</span>
        </span>
      </div>

      {/* Line 2: XTRAORDINAIRES™ (Unbroken, properly aligned) */}
      <div className={`${isFooter ? 'mt-1' : 'mt-[3px]'} flex items-start justify-center leading-none`}>
        <span
          className={`font-brand font-bold tracking-[0.08em] ${
            isFooter ? 'text-[0.72rem]' : 'text-[0.58rem] sm:text-[0.67rem]'
          } ${goldText}`}
        >
          XTRAORDINAIRES
        </span>
        <span
          className={`font-inter font-bold ${
            isFooter ? 'text-[7.5px]' : 'text-[6.5px] sm:text-[7px]'
          } ml-0.5 -mt-[1px] ${primaryText}`}
        >
          ™
        </span>
      </div>

      {/* Line 3: — 2027 EDITION — */}
      <div
        className={`${isFooter ? 'mt-1.5' : 'mt-1'} w-full flex items-center justify-center gap-1.5`}
      >
        <span
          className={`h-px flex-1 ${isFooter ? 'max-w-[32px]' : 'max-w-[20px] sm:max-w-[26px]'} ${ruleBg}`}
          aria-hidden="true"
        />
        <span
          className={`font-inter font-semibold tracking-[0.22em] uppercase whitespace-nowrap ${
            isFooter ? 'text-[8.5px]' : 'text-[7px] sm:text-[8px]'
          } ${editionText}`}
        >
          2027 EDITION
        </span>
        <span
          className={`h-px flex-1 ${isFooter ? 'max-w-[32px]' : 'max-w-[20px] sm:max-w-[26px]'} ${ruleBg}`}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
