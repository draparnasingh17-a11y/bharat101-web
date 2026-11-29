interface SovereignRibbonProps {
  className?: string;
}

/**
 * Permanent 4px Sovereign Tricolor Ribbon anchored to the top browser edge.
 * Saffron (#FF9933) | White (#FFFFFF) | India Green (#138808)
 */
export function SovereignRibbon({className = ''}: SovereignRibbonProps) {
  return (
    <div
      aria-hidden="true"
      data-testid="sovereign-tricolor-ribbon"
      className={`w-full h-[4px] grid grid-cols-3 shrink-0 ${className}`}
    >
      <span className="block h-full bg-[#FF9933]" />
      <span className="block h-full bg-[#FFFFFF]" />
      <span className="block h-full bg-[#138808]" />
    </div>
  );
}

interface TricolorHairlineProps {
  variant?: 'full' | 'editorial' | 'centered';
  onDark?: boolean;
  className?: string;
}

/**
 * Refined hairline tricolor divider for footer top edge and editorial section rules.
 */
export function TricolorHairline({
  variant = 'editorial',
  onDark = false,
  className = '',
}: TricolorHairlineProps) {
  if (variant === 'full') {
    return (
      <div
        aria-hidden="true"
        data-testid="footer-tricolor-divider"
        className={`w-full h-[2px] grid grid-cols-3 ${className}`}
      >
        <span className="block h-full bg-[#FF9933]/90" />
        <span className="block h-full bg-[#FBF9F5]/85" />
        <span className="block h-full bg-[#138808]/90" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`inline-flex items-center gap-1 ${
        variant === 'centered' ? 'justify-center' : ''
      } ${className}`}
    >
      <span className="w-6 h-[1.5px] bg-[#E67E22]" />
      <span
        className={`w-5 h-[1.5px] ${onDark ? 'bg-[#FBF9F5]/80' : 'bg-[#C59B27]'}`}
      />
      <span className="w-6 h-[1.5px] bg-[#138808]" />
    </div>
  );
}
