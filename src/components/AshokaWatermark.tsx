interface AshokaWatermarkProps {
  className?: string;
}

const SPOKE_ANGLES = Array.from({length: 24}, (_, index) => index * 15);
const HALF_SPOKE_ANGLES = Array.from({length: 24}, (_, index) => index * 15 + 7.5);

/**
 * Subtle, low-opacity (5-7%) ceremonial 24-spoke Ashoka Chakra & geometric mandala SVG watermark.
 * Pure linework, pointer-events-none, aria-hidden.
 */
export function AshokaWatermark({className = ''}: AshokaWatermarkProps) {
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      data-testid="ashoka-chakra-watermark"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Outer Geometric Mandala Rings */}
      <circle cx="300" cy="300" r="286" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 5" />
      <circle cx="300" cy="300" r="268" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="300" cy="300" r="256" stroke="currentColor" strokeWidth="0.7" />

      {/* Outer Ceremonial Rim of the Chakra */}
      <circle cx="300" cy="300" r="224" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="300" cy="300" r="210" stroke="currentColor" strokeWidth="1.2" />

      {/* Inner Hub Concentric Rings */}
      <circle cx="300" cy="300" r="56" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="300" cy="300" r="42" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="300" cy="300" r="16" stroke="currentColor" strokeWidth="1.2" />

      {/* 24 Ceremonial Spokes */}
      {SPOKE_ANGLES.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const innerX = 300 + Math.cos(rad) * 42;
        const innerY = 300 + Math.sin(rad) * 42;
        const midX = 300 + Math.cos(rad) * 145;
        const midY = 300 + Math.sin(rad) * 145;
        const outerX = 300 + Math.cos(rad) * 210;
        const outerY = 300 + Math.sin(rad) * 210;
        const leftRad = ((angle - 1.7) * Math.PI) / 180;
        const rightRad = ((angle + 1.7) * Math.PI) / 180;
        const leftX = 300 + Math.cos(leftRad) * 145;
        const leftY = 300 + Math.sin(leftRad) * 145;
        const rightX = 300 + Math.cos(rightRad) * 145;
        const rightY = 300 + Math.sin(rightRad) * 145;
        const outerTipX = 300 + Math.cos(rad) * 268;
        const outerTipY = 300 + Math.sin(rad) * 268;
        const outerBaseX = 300 + Math.cos(rad) * 224;
        const outerBaseY = 300 + Math.sin(rad) * 224;

        return (
          <g key={angle}>
            <path
              d={`M ${innerX.toFixed(2)} ${innerY.toFixed(2)} L ${leftX.toFixed(2)} ${leftY.toFixed(2)} L ${outerX.toFixed(2)} ${outerY.toFixed(2)} L ${rightX.toFixed(2)} ${rightY.toFixed(2)} Z`}
              stroke="currentColor"
              strokeWidth="1"
              fill="currentColor"
              fillOpacity="0.18"
            />
            <line
              x1={innerX.toFixed(2)}
              y1={innerY.toFixed(2)}
              x2={midX.toFixed(2)}
              y2={midY.toFixed(2)}
              stroke="currentColor"
              strokeWidth="0.9"
            />
            <line
              x1={outerBaseX.toFixed(2)}
              y1={outerBaseY.toFixed(2)}
              x2={outerTipX.toFixed(2)}
              y2={outerTipY.toFixed(2)}
              stroke="currentColor"
              strokeWidth="0.6"
              strokeOpacity="0.55"
            />
          </g>
        );
      })}

      {/* 24 Perimeter Lotus Nodes Between Spokes */}
      {HALF_SPOKE_ANGLES.map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const dotX = 300 + Math.cos(rad) * 204;
        const dotY = 300 + Math.sin(rad) * 204;
        const outerArcX = 300 + Math.cos(rad) * 246;
        const outerArcY = 300 + Math.sin(rad) * 246;
        return (
          <g key={angle}>
            <circle cx={dotX.toFixed(2)} cy={dotY.toFixed(2)} r="3.4" fill="currentColor" />
            <circle
              cx={outerArcX.toFixed(2)}
              cy={outerArcY.toFixed(2)}
              r="2.2"
              stroke="currentColor"
              strokeWidth="0.8"
            />
          </g>
        );
      })}
    </svg>
  );
}
