import styles from './SkillsFigure.module.css';

export default function SkillsFigure() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <svg className={styles.scene} viewBox="0 0 240 150" fill="none">
        <defs>
          <radialGradient id="skills-glow" cx="58%" cy="42%" r="50%">
            <stop offset="0%" stopColor="#C4A574" stopOpacity="0.24" />
            <stop offset="70%" stopColor="#C4A574" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#C4A574" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse className={styles.glow} cx="150" cy="68" rx="78" ry="48" fill="url(#skills-glow)" />

        <g fontFamily="ui-monospace, Menlo, monospace" fontSize="8" fill="#C4A574">
          <text className={styles.bitA} x="18" y="28">01</text>
          <text className={styles.bitB} x="196" y="128">{'</>'}</text>
        </g>

        {/* Tools being reached for */}
        <g className={styles.toolA}>
          <rect x="156" y="22" width="52" height="34" rx="3" fill="#050505" stroke="#F0EDE8" strokeWidth="1.4" />
          <path d="M164 34 H192 M164 42 H184" stroke="#C4A574" strokeWidth="1.3" strokeLinecap="round" />
          <path className={styles.caret} d="M188 39 V46" stroke="#C4A574" strokeWidth="1.4" strokeLinecap="round" />
        </g>
        <g className={styles.toolB}>
          <circle cx="196" cy="78" r="11" fill="#050505" stroke="#F0EDE8" strokeWidth="1.4" />
          <circle cx="196" cy="78" r="3" fill="#C4A574" />
        </g>
        <g className={styles.toolC}>
          <rect x="148" y="96" width="40" height="18" rx="9" fill="#050505" stroke="rgba(196,165,116,0.7)" strokeWidth="1.2" />
          <path d="M158 105 H178" stroke="#F0EDE8" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        {/* Reaching arm */}
        <g className={styles.arm}>
          <path d="M28 128 Q78 118 112 86" stroke="#F0EDE8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M112 86 Q124 74 138 70" stroke="#F0EDE8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M132 78 Q140 70 146 66" stroke="rgba(240,237,232,0.7)" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M134 84 Q144 78 150 76" stroke="rgba(240,237,232,0.55)" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="148" cy="68" r="2.2" fill="#080706" stroke="#C4A574" strokeWidth="1.1" />
        </g>
      </svg>
    </div>
  );
}
