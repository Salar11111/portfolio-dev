import styles from './AboutFigure.module.css';

export default function AboutFigure() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <svg className={styles.scene} viewBox="0 0 280 230" fill="none">
        <defs>
          <radialGradient id="about-glow" cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#C4A574" stopOpacity="0.26" />
            <stop offset="62%" stopColor="#C4A574" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#C4A574" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse className={styles.glow} cx="168" cy="108" rx="86" ry="62" fill="url(#about-glow)" />
        <path d="M28 198 H252" stroke="rgba(196,165,116,0.45)" strokeWidth="1.4" strokeLinecap="round" />
        <ellipse cx="118" cy="200" rx="64" ry="4" fill="rgba(196,165,116,0.07)" />

        <g fontFamily="ui-monospace, Menlo, monospace" fontSize="8" fill="#C4A574">
          <text className={styles.bitA} x="22" y="46">01</text>
          <text className={styles.bitB} x="236" y="40">{'{ }'}</text>
          <text className={styles.bitC} x="228" y="168" fill="#F0EDE8" opacity="0.5">10</text>
        </g>
        <g fill="#C4A574" opacity="0.55">
          <circle cx="46" cy="28" r="1" />
          <circle cx="250" cy="96" r="1.1" />
          <circle cx="24" cy="140" r="0.9" />
        </g>

        {/* Role board */}
        <rect x="154" y="46" width="98" height="128" rx="4" fill="#050505" stroke="#F0EDE8" strokeWidth="1.6" />
        <path d="M166 58 H210" stroke="#C4A574" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M214 58 H236" stroke="rgba(240,237,232,0.4)" strokeWidth="1.4" strokeLinecap="round" />
        <g className={styles.lanes}>
          <rect className={styles.lane} x="166" y="72" width="74" height="16" rx="2" />
          <rect className={styles.lane} x="166" y="96" width="74" height="16" rx="2" />
          <rect className={styles.lane} x="166" y="120" width="74" height="16" rx="2" />
          <rect className={styles.lane} x="166" y="144" width="74" height="16" rx="2" />
        </g>

        {/* Card sliding into a lane */}
        <g className={styles.card}>
          <rect x="168" y="98" width="36" height="12" rx="1.5" fill="#080706" stroke="#C4A574" strokeWidth="1.2" />
          <path d="M174 104 H196" stroke="rgba(240,237,232,0.7)" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        {/* Standing person sorting the board */}
        <g className={styles.bob}>
          <circle cx="86" cy="78" r="13" stroke="#F0EDE8" strokeWidth="1.6" />
          <path d="M74 74 Q82 62 98 70" stroke="#F0EDE8" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M73 76 Q74 62 86 60 Q99 60 100 74" stroke="#C4A574" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M80 92 L78 98 M92 92 L94 98" stroke="#F0EDE8" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M78 98 Q86 104 94 98 L108 112 Q112 140 104 168 Q86 176 70 168 Q66 140 74 112 Z" stroke="#F0EDE8" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M80 100 Q86 108 92 100" stroke="#C4A574" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M74 168 L66 196 M104 168 L114 196" stroke="#F0EDE8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M58 196 H74 M106 196 H124" stroke="rgba(240,237,232,0.7)" strokeWidth="1.4" strokeLinecap="round" />
          <path className={styles.arm} d="M102 118 Q124 112 150 104" stroke="#F0EDE8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M78 124 Q64 138 58 128" stroke="rgba(240,237,232,0.75)" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="46" y="120" width="16" height="11" rx="1.5" fill="#080706" stroke="#C4A574" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}
