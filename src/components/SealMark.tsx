type Props = {
  className?: string;
};

export default function SealMark({ className }: Props) {
  const gold = 'url(#nav-seal-gold)';
  const stroke = '#D9BC82';

  return (
    <svg className={className} viewBox="274 278 476 476" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="nav-seal-gold" x1="180" y1="120" x2="840" y2="900" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F0DCA8" />
          <stop offset="0.48" stopColor="#C4A574" />
          <stop offset="1" stopColor="#9F7E4C" />
        </linearGradient>
      </defs>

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
    </svg>
  );
}
