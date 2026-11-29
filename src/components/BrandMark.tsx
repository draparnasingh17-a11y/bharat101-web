interface BrandMarkProps {
  size?: 'header' | 'hero' | 'footer';
  theme?: 'light' | 'dark';
  className?: string;
}

/**
 * 24-spoke Ashoka Chakra emblem styled to serve as the "0" inside "101".
 */
function AshokaZeroChakra({
  className = 'w-6 h-6',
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
      className={`inline-block align-middle ${className}`}
    >
      <circle cx="32" cy="32" r="28" stroke={strokeColor} strokeWidth="3.6" />
      <circle cx="32" cy="32" r="23.2" stroke={strokeColor} strokeWidth="1.2" opacity="0.8" />
      <circle cx="32" cy="32" r="5.5" fill={strokeColor} />
      {spokes.map((angle) => (
        <line
          key={angle}
          x1="32"
          y1="8.8"
          x2="32"
          y2="26.5"
          stroke={strokeColor}
          strokeWidth="1.65"
          strokeLinecap="round"
          transform={`rotate(${angle} 32 32)`}
        />
      ))}
    </svg>
  );
}

/**
 * Sweeping antique gold calligraphic "X" matching the Bharat 101 Xtraordinaires mockup emblem.
 */
function SweepingGoldX({className = 'w-7 h-7'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id="goldSweepGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFBA63" />
          <stop offset="48%" stopColor="#B38A4A" />
          <stop offset="100%" stopColor="#8E682B" />
        </linearGradient>
      </defs>
      {/* Primary thick descending stroke */}
      <path
        d="M11 10 C18 12, 23 19, 32 33 C40 46, 46 54, 55 56 L45 58 C38 55, 33 46, 25 34 C18 22, 13 15, 7 12 Z"
        fill="url(#goldSweepGrad)"
      />
      {/* Graceful ascending golden ribbon slash */}
      <path
        d="M57 5 C46 15, 36 27, 25 40 C17 49, 10 55, 4 59 C11 57, 19 51, 29 41 C40 30, 50 18, 60 8 Z"
        fill="url(#goldSweepGrad)"
      />
      {/* Delicate gold serif accents */}
      <path
        d="M9 11 L20 11 M42 56 L55 56"
        stroke="#B38A4A"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BrandMark({size = 'header', theme = 'light', className = ''}: BrandMarkProps) {
  const isDark = theme === 'dark';
  const primaryText = isDark ? 'text-[#FFFFFF]' : 'text-[#102A50]';
  const chakraColor = isDark ? '#E2C275' : '#102A50';
  const goldText = isDark ? 'text-[#E0BE6F]' : 'text-[#A87D36]';
  const editionText = isDark ? 'text-[#FFFFFF]/80' : 'text-[#102A50]';
  const ruleBg = isDark ? 'bg-[#E0BE6F]/55' : 'bg-[#B38A4A]/60';

  if (size === 'hero') {
    return (
      <div className={`inline-flex flex-col select-none ${className}`} aria-label="BHARAT 101 XTRAORDINAIRES — 2027 EDITION">
        <div className="flex items-start gap-0.5 sm:gap-1">
          <SweepingGoldX className="w-12 h-12 sm:w-16 sm:h-16 md:w-[74px] md:h-[74px] -mt-1 sm:mt-2 -mr-2 sm:-mr-3" />
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 sm:gap-2 leading-none">
              <span
                className={`font-serif font-bold tracking-[0.03em] text-[2rem] sm:text-[2.75rem] lg:text-[3.05rem] ${primaryText}`}
              >
                BHARAT
              </span>
              <span className="inline-flex items-center font-serif font-bold text-[2.05rem] sm:text-[2.85rem] lg:text-[3.15rem] leading-none">
                <span className="bg-gradient-to-b from-[#CFA64D] via-[#B38A4A] to-[#8C6426] bg-clip-text text-transparent">
                  1
                </span>
                <AshokaZeroChakra
                  className="w-[30px] h-[30px] sm:w-[40px] sm:h-[40px] lg:w-[44px] lg:h-[44px] mx-[1px] -mt-0.5"
                  strokeColor={chakraColor}
                />
                <span className="bg-gradient-to-b from-[#CFA64D] via-[#B38A4A] to-[#8C6426] bg-clip-text text-transparent">
                  1
                </span>
              </span>
            </div>

            <div className="flex items-start leading-none -mt-0.5 sm:-mt-1 pl-1">
              <span className="font-serif font-bold tracking-[0.035em] text-[1.48rem] sm:text-[2.05rem] lg:text-[2.3rem] bg-gradient-to-b from-[#C79C43] via-[#AD8136] to-[#875F22] bg-clip-text text-transparent">
                TRAORDINAIRES
              </span>
              <span className={`font-sans font-bold text-[9px] sm:text-[11px] ml-0.5 mt-0.5 ${primaryText}`}>
                ™
              </span>
            </div>

            <div className="mt-1.5 sm:mt-2 flex items-center gap-2.5 pl-1">
              <span className={`h-[1.5px] flex-1 max-w-[68px] ${ruleBg}`} aria-hidden="true" />
              <span
                className={`font-sans font-bold tracking-[0.22em] text-[10px] sm:text-[12px] uppercase whitespace-nowrap ${editionText}`}
              >
                2027 EDITION
              </span>
              <span className={`h-[1.5px] flex-1 max-w-[68px] ${ruleBg}`} aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isFooter = size === 'footer';

  return (
    <div
      className={`inline-flex items-start select-none ${className}`}
      aria-label="BHARAT 101 XTRAORDINAIRES — 2027 EDITION"
    >
      <SweepingGoldX
        className={
          isFooter
            ? 'w-9 h-9 mt-1 -mr-1.5'
            : 'w-7 h-7 sm:w-8 sm:h-8 mt-1 -mr-1.5'
        }
      />
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1">
          <span
            className={`font-serif font-bold tracking-[0.025em] ${
              isFooter ? 'text-[1.2rem]' : 'text-[1.02rem] sm:text-[1.12rem]'
            } ${primaryText}`}
          >
            BHARAT
          </span>
          <span
            className={`inline-flex items-center font-serif font-bold ${
              isFooter ? 'text-[1.22rem]' : 'text-[1.05rem] sm:text-[1.15rem]'
            }`}
          >
            <span className={goldText}>1</span>
            <AshokaZeroChakra
              className={
                isFooter ? 'w-[17px] h-[17px] mx-[1px]' : 'w-[15px] h-[15px] sm:w-[16px] sm:h-[16px] mx-[0.5px]'
              }
              strokeColor={chakraColor}
            />
            <span className={goldText}>1</span>
          </span>
        </div>
        <div className="flex items-start -mt-[1px] pl-0.5">
          <span
            className={`font-serif font-bold tracking-[0.03em] ${
              isFooter ? 'text-[0.88rem]' : 'text-[0.76rem] sm:text-[0.82rem]'
            } ${goldText}`}
          >
            TRAORDINAIRES
          </span>
          <span className={`font-sans font-bold text-[7px] ml-0.5 ${primaryText}`}>™</span>
        </div>
        <div className="mt-1 flex items-center gap-1.5 pl-0.5">
          <span className={`h-px w-4 sm:w-5 ${ruleBg}`} aria-hidden="true" />
          <span
            className={`font-sans font-bold tracking-[0.18em] uppercase whitespace-nowrap ${
              isFooter ? 'text-[8.5px]' : 'text-[7.5px] sm:text-[8px]'
            } ${editionText}`}
          >
            2027 EDITION
          </span>
          <span className={`h-px w-4 sm:w-5 ${ruleBg}`} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
