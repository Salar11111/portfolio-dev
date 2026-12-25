'use client';

import { useEffect, useState } from 'react';

type Props = {
  /** Unique prefix so duplicated SVGs (one per door leaf) do not share gradient IDs. */
  idPrefix: string;
  className?: string;
};

// Closed clockwise track through the three name-coin positions, centred on the MABS medallion.
const RAIL_D =
  'M 512 198 C 687.6 198 830 340.4 830 516 ' +
  'C 830 691.6 687.6 834 512 834 ' +
  'C 336.4 834 194 691.6 194 516 ' +
  'C 194 340.4 336.4 198 512 198 Z';

const LAP_SECONDS = 32;

export default function SealEmblem({ idPrefix, className }: Props) {
  const [reduced, setReduced] = useState(false);
  const gold = `url(#${idPrefix}-gold)`;
  const stroke = '#D9BC82';

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  return (
    <svg className={className} viewBox="0 0 1024 1024" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${idPrefix}-gold`} x1="180" y1="120" x2="840" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F0DCA8" />
          <stop offset="0.48" stopColor="#C4A574" />
          <stop offset="1" stopColor="#9F7E4C" />
        </linearGradient>
      </defs>

      {/* Central medallion — kept translucent so the starfield shows through */}
      <circle cx="512" cy="516" r="214" fill="rgba(0,0,0,0.28)" stroke={gold} strokeWidth="2.8" />
      <circle cx="512" cy="516" r="205" stroke={stroke} strokeWidth="1" />
      <circle
        cx="512"
        cy="516"
        r="195"
        stroke={gold}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeDasharray="0.5 16.1"
      />
      <circle cx="512" cy="516" r="175" stroke={stroke} strokeWidth="1.3" />

      {/* Medallion ornaments */}
      <g stroke={gold} strokeWidth="1.6" strokeLinecap="round">
        <path d="M410 418 H488 M536 418 H614" />
        <path d="M410 616 H488 M536 616 H614" />
      </g>
      <g fill={gold}>
        <path d="M512 396 Q515 412 530 418 Q515 424 512 440 Q509 424 494 418 Q509 412 512 396 Z" />
        <path d="M512 594 Q515 610 530 616 Q515 622 512 638 Q509 622 494 616 Q509 610 512 594 Z" />
        <circle cx="497" cy="418" r="3.6" />
        <circle cx="527" cy="418" r="3.6" />
        <circle cx="497" cy="616" r="3.6" />
        <circle cx="527" cy="616" r="3.6" />
      </g>

      <text
        x="517.5"
        y="546"
        textAnchor="middle"
        fontFamily="'Cinzel', 'Times New Roman', serif"
        fontWeight="500"
        fontSize="92"
        letterSpacing="11"
        fill={gold}
      >
        MABS
      </text>

      {/* Stationary rails: the outer track and its parallel guide line */}
      <g fill="none" stroke={gold}>
        <circle cx="512" cy="516" r="332" strokeWidth="1.1" opacity="0.55" />
        <path d={RAIL_D} strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <g fill={gold}>
        <circle cx="225" cy="350" r="5" />
        <circle cx="299" cy="262" r="4" />
        <circle cx="725" cy="262" r="4" />
        <circle cx="799" cy="350" r="5" />
        <path d="M512 842 Q515 855 531 861 Q515 867 512 880 Q509 867 493 861 Q509 855 512 842 Z" />
        <circle cx="512" cy="904" r="5" />
      </g>

      {/* The three Urdu coins ride the fixed rail clockwise, evenly spaced. */}
      <Coin cx={512} cy={198} label="محمد" gold={gold} delay={0} railD={RAIL_D} reduced={reduced} />
      <Coin cx={794} cy={670} label="سالار" gold={gold} delay={-LAP_SECONDS / 3} railD={RAIL_D} reduced={reduced} />
      <Coin cx={230} cy={670} label="ابو بکر" gold={gold} delay={-(LAP_SECONDS * 2) / 3} railD={RAIL_D} reduced={reduced} />
    </svg>
  );
}

function Coin({
  cx,
  cy,
  label,
  gold,
  delay,
  railD,
  reduced,
}: {
  cx: number;
  cy: number;
  label: string;
  gold: string;
  delay: number;
  railD: string;
  reduced: boolean;
}) {
  const body = (
    <g>
      <circle cx="0" cy="0" r="82" fill="rgba(0,0,0,0.42)" stroke={gold} strokeWidth="2.6" />
      <circle cx="0" cy="0" r="72" stroke="#D9BC82" strokeWidth="1.2" />
      <text
        x="0"
        y="13"
        textAnchor="middle"
        fontFamily="'Noto Nastaliq Urdu', serif"
        fontSize="42"
        fill={gold}
      >
        {label}
      </text>
    </g>
  );

  if (reduced) {
    return <g transform={`translate(${cx} ${cy})`}>{body}</g>;
  }

  return (
    <g>
      <animateMotion dur={`${LAP_SECONDS}s`} begin={`${delay}s`} repeatCount="indefinite" rotate="0" path={railD} />
      {body}
    </g>
  );
}
