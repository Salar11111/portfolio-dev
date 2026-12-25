import { PERSON } from '@/lib/data';
import styles from './Coder.module.css';

export default function Coder() {
  return (
    <div className={styles.wrap}>
      <svg className={styles.scene} viewBox="0 0 260 200" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="coder-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C4A574" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#C4A574" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#C4A574" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="coder-screen" x1="156" y1="52" x2="222" y2="116" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0E0C09" />
            <stop offset="100%" stopColor="#040404" />
          </linearGradient>
          <linearGradient id="coder-floor" x1="18" y1="164" x2="242" y2="164" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C4A574" stopOpacity="0" />
            <stop offset="20%" stopColor="#C4A574" stopOpacity="0.6" />
            <stop offset="80%" stopColor="#C4A574" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#C4A574" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ambient halo + drifting code fragments */}
        <ellipse className={styles.glow} cx="176" cy="86" rx="72" ry="52" fill="url(#coder-glow)" />
        <g className={styles.bits} fontFamily="ui-monospace, Menlo, monospace" fontSize="8" fill="#C4A574">
          <text className={styles.bitA} x="24" y="52">0101</text>
          <text className={styles.bitB} x="228" y="42">{'{ }'}</text>
          <text className={styles.bitC} x="222" y="126">{'</>'}</text>
          <text className={styles.bitA} x="40" y="118" fill="#F0EDE8" opacity="0.5">10</text>
        </g>
        <g fill="#C4A574" opacity="0.55">
          <circle cx="34" cy="30" r="1" />
          <circle cx="238" cy="82" r="1.2" />
          <circle cx="122" cy="28" r="0.9" />
        </g>

        {/* Floor */}
        <path d="M18 164 H242" stroke="url(#coder-floor)" strokeWidth="1.5" strokeLinecap="round" />
        <ellipse cx="150" cy="166" rx="72" ry="4" fill="rgba(196,165,116,0.07)" />

        {/* Chair */}
        <path d="M46 96 Q40 122 48 144" stroke="rgba(240,237,232,0.55)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M48 144 H84" stroke="#F0EDE8" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M65 145 V161 M55 164 Q65 158 76 164" stroke="rgba(240,237,232,0.75)" strokeWidth="1.3" strokeLinecap="round" />

        {/* Person — head, headphones, hoodie, seated legs */}
        <g className={styles.bob}>
          <circle cx="72" cy="60" r="13.5" stroke="#F0EDE8" strokeWidth="1.6" />
          <path d="M59 56 Q68 44 84 52" stroke="#F0EDE8" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M58 58 Q57 44 70 41 Q84 40 86 55" stroke="#C4A574" strokeWidth="1.4" strokeLinecap="round" />
          <rect x="82" y="56" width="5" height="10" rx="2.5" fill="#070707" stroke="#C4A574" strokeWidth="1.2" />
          <path d="M66 74 L64 80 M78 74 L80 80" stroke="#F0EDE8" strokeWidth="1.4" strokeLinecap="round" />
          <path
            d="M64 80 Q72 85 80 80 L94 90 Q98 112 92 136 Q73 143 56 136 Q54 112 60 90 Z"
            stroke="#F0EDE8"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M66 81 Q72 90 78 81" stroke="#C4A574" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M64 96 Q74 100 90 96" stroke="rgba(196,165,116,0.4)" strokeWidth="1" strokeLinecap="round" />
        </g>

        {/* Seated legs */}
        <path d="M62 136 Q78 142 102 140 L106 161 L122 163" stroke="#F0EDE8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M74 140 Q90 147 108 146 L112 163 L128 164" stroke="rgba(240,237,232,0.55)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />

        {/* Typing arms */}
        <path className={styles.arm} d="M88 95 Q100 110 108 124 L128 131" stroke="#F0EDE8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path className={styles.armDelay} d="M78 98 Q92 118 100 128 L124 136" stroke="rgba(240,237,232,0.8)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Desk + keyboard + mouse + mug */}
        <path d="M112 142 H238 M112 147 H238" stroke="#F0EDE8" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M122 147 V164 M228 147 V164" stroke="rgba(240,237,232,0.7)" strokeWidth="1.4" strokeLinecap="round" />
        <rect x="120" y="130" width="44" height="8" rx="2" fill="#080706" stroke="#C4A574" strokeWidth="1.3" />
        <path d="M126 132 V136 M132 132 V136 M138 132 V136 M144 132 V136 M150 132 V136 M156 132 V136" stroke="rgba(196,165,116,0.6)" strokeWidth="0.8" />
        <ellipse cx="180" cy="137" rx="5" ry="3" fill="#080706" stroke="rgba(240,237,232,0.65)" strokeWidth="1.1" />
        <path d="M180 134 V136" stroke="#C4A574" strokeWidth="0.9" strokeLinecap="round" />
        <path d="M208 132 H218 V141 Q213 144 208 141 Z" fill="#080706" stroke="#C4A574" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M218 134 Q223 134 223 137 Q223 140 218 140" stroke="#C4A574" strokeWidth="1.1" strokeLinecap="round" />
        <path className={styles.steam} d="M211 128 Q209 124 212 121 M215 128 Q217 124 214 121" stroke="rgba(196,165,116,0.55)" strokeWidth="1" strokeLinecap="round" />

        {/* Monitor */}
        <path d="M188 116 V141 M172 141 H204" stroke="#F0EDE8" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="148" y="42" width="80" height="76" rx="4.5" fill="#050505" stroke="#F0EDE8" strokeWidth="1.7" />
        <rect x="154" y="48" width="68" height="64" rx="1.5" fill="url(#coder-screen)" stroke="rgba(196,165,116,0.22)" strokeWidth="0.8" />
        <circle cx="159" cy="53" r="1.3" fill="#C4A574" />
        <circle cx="164" cy="53" r="1.3" fill="rgba(240,237,232,0.35)" />
        <circle cx="169" cy="53" r="1.3" fill="rgba(240,237,232,0.35)" />
        <path d="M154 58 H222" stroke="rgba(196,165,116,0.18)" strokeWidth="0.8" />
        <g strokeLinecap="round">
          <path d="M161 65 H180" stroke="#C4A574" strokeWidth="1.5" />
          <path d="M184 65 H197" stroke="rgba(240,237,232,0.75)" strokeWidth="1.5" />
          <path d="M165 73 H190" stroke="rgba(240,237,232,0.6)" strokeWidth="1.4" />
          <path d="M194 73 H208" stroke="#C4A574" strokeWidth="1.4" />
          <path d="M165 81 H178" stroke="rgba(240,237,232,0.45)" strokeWidth="1.4" />
          <path d="M182 81 H204" stroke="rgba(240,237,232,0.6)" strokeWidth="1.4" />
          <path d="M161 89 H172" stroke="#C4A574" strokeWidth="1.4" />
          <path d="M176 89 H198" stroke="rgba(240,237,232,0.45)" strokeWidth="1.4" />
          <path d="M165 97 H186" stroke="rgba(196,165,116,0.75)" strokeWidth="1.4" />
        </g>
        <path className={styles.caret} d="M190 94 V101" stroke="#C4A574" strokeWidth="1.6" strokeLinecap="round" />
        <path className={styles.scan} d="M155 60 H221" stroke="rgba(196,165,116,0.35)" strokeWidth="1.5" />
        <circle cx="188" cy="114" r="1.2" fill="#C4A574" />
      </svg>

      <a className={styles.email} href={PERSON.mailto}>
        <span>{PERSON.email}</span>
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden>
          <path d="M2 10L10 2M10 2H5.5M10 2V6.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </div>
  );
}
