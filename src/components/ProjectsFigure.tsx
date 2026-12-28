import styles from './ProjectsFigure.module.css';

export default function ProjectsFigure() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <svg className={styles.scene} viewBox="0 0 250 150" fill="none">
        <defs>
          <radialGradient id="projects-glow" cx="62%" cy="42%" r="52%">
            <stop offset="0%" stopColor="#C4A574" stopOpacity="0.24" />
            <stop offset="70%" stopColor="#C4A574" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#C4A574" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse className={styles.glow} cx="158" cy="72" rx="78" ry="46" fill="url(#projects-glow)" />

        <g fontFamily="ui-monospace, Menlo, monospace" fontSize="8" fill="#C4A574">
          <text className={styles.bitA} x="188" y="28">01</text>
          <text className={styles.bitB} x="214" y="132">{'</>'}</text>
        </g>

        <g className={styles.frame}>
          <rect x="132" y="28" width="86" height="58" rx="3" fill="#050505" stroke="#F0EDE8" strokeWidth="1.5" />
          <path d="M132 40 H218" stroke="rgba(196,165,116,0.4)" strokeWidth="1" />
          <circle cx="140" cy="34" r="1.6" fill="#C4A574" />
          <circle cx="146" cy="34" r="1.6" fill="rgba(240,237,232,0.35)" />
          <circle cx="152" cy="34" r="1.6" fill="rgba(240,237,232,0.35)" />
          <path d="M142 50 H176 M142 58 H196 M142 66 H164" stroke="rgba(240,237,232,0.55)" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M180 66 H202" stroke="#C4A574" strokeWidth="1.3" strokeLinecap="round" />
          <path className={styles.caret} d="M168 63 V70" stroke="#C4A574" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        <g className={styles.shelf}>
          <rect x="146" y="98" width="58" height="22" rx="2" fill="#050505" stroke="rgba(196,165,116,0.55)" strokeWidth="1.2" />
          <path d="M154 109 H194" stroke="rgba(240,237,232,0.45)" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        <g className={styles.bob}>
          <circle cx="58" cy="52" r="11" stroke="#F0EDE8" strokeWidth="1.5" />
          <path d="M48 49 Q55 39 68 46" stroke="#F0EDE8" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M47 51 Q48 39 58 38 Q69 38 70 50" stroke="#C4A574" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M53 64 L51 70 M63 64 L65 70" stroke="#F0EDE8" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M51 70 Q58 75 65 70 L74 82 Q78 108 70 124 Q58 130 46 124 Q42 108 48 82 Z" stroke="#F0EDE8" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M53 72 Q58 78 63 72" stroke="#C4A574" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M48 124 L40 142 M70 124 L80 142" stroke="#F0EDE8" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M34 142 H48 M74 142 H88" stroke="rgba(240,237,232,0.65)" strokeWidth="1.3" strokeLinecap="round" />
          <path className={styles.arm} d="M70 84 Q98 70 128 62" stroke="#F0EDE8" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M64 92 Q90 96 124 92" stroke="rgba(240,237,232,0.7)" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
