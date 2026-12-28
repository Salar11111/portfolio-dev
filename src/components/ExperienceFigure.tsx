import styles from './ExperienceFigure.module.css';

export default function ExperienceFigure() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <svg className={styles.scene} viewBox="0 0 250 150" fill="none">
        <defs>
          <radialGradient id="experience-glow" cx="58%" cy="48%" r="52%">
            <stop offset="0%" stopColor="#C4A574" stopOpacity="0.24" />
            <stop offset="70%" stopColor="#C4A574" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#C4A574" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse className={styles.glow} cx="150" cy="78" rx="82" ry="48" fill="url(#experience-glow)" />

        <g fontFamily="ui-monospace, Menlo, monospace" fontSize="8" fill="#C4A574">
          <text className={styles.bitA} x="18" y="28">01</text>
          <text className={styles.bitB} x="214" y="36">10</text>
        </g>

        <path
          className={styles.path}
          d="M78 108 C 112 108, 118 52, 154 52 S 196 108, 228 78"
          stroke="rgba(196,165,116,0.45)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <circle className={styles.stop} cx="112" cy="86" r="3.2" />
        <circle className={`${styles.stop} ${styles.stopB}`} cx="168" cy="58" r="3.2" />
        <circle className={`${styles.stop} ${styles.stopC}`} cx="214" cy="86" r="3.2" />
        <circle className={styles.bead} r="4.2" cx="0" cy="0" fill="#C4A574" />

        <g className={styles.bob}>
          <circle cx="42" cy="58" r="11" stroke="#F0EDE8" strokeWidth="1.5" />
          <path d="M32 55 Q39 45 52 52" stroke="#F0EDE8" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M31 57 Q32 45 42 44 Q53 44 54 56" stroke="#C4A574" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M37 70 L35 76 M47 70 L49 76" stroke="#F0EDE8" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M35 76 Q42 81 49 76 L58 86 Q61 108 55 122 Q42 128 30 122 Q27 108 32 86 Z" stroke="#F0EDE8" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M37 78 Q42 84 47 78" stroke="#C4A574" strokeWidth="1.1" strokeLinecap="round" />
          <path className={styles.step} d="M34 122 L28 140 M52 122 L60 140" stroke="#F0EDE8" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M22 140 H34 M54 140 H66" stroke="rgba(240,237,232,0.65)" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M56 90 Q68 96 76 108" stroke="#F0EDE8" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
