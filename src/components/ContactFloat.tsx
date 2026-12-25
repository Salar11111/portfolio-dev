import styles from './ContactFloat.module.css';

export default function ContactFloat() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <svg className={styles.scene} viewBox="0 0 240 200" fill="none">
        <defs>
          <radialGradient id="contact-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C4A574" stopOpacity="0.26" />
            <stop offset="60%" stopColor="#C4A574" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#C4A574" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse className={styles.glow} cx="146" cy="92" rx="74" ry="54" fill="url(#contact-glow)" />
        <ellipse cx="92" cy="176" rx="58" ry="4" fill="rgba(196,165,116,0.07)" />

        {/* Drifting code fragments */}
        <g fontFamily="ui-monospace, Menlo, monospace" fontSize="8" fill="#C4A574">
          <text className={styles.bitA} x="18" y="44">0101</text>
          <text className={styles.bitB} x="206" y="128">{'</>'}</text>
          <text className={styles.bitC} x="34" y="156" fill="#F0EDE8" opacity="0.5">@</text>
        </g>
        <g fill="#C4A574" opacity="0.55">
          <circle cx="216" cy="36" r="1" />
          <circle cx="24" cy="112" r="1.2" />
          <circle cx="128" cy="170" r="0.9" />
        </g>

        {/* Signal rings + dotted trajectory */}
        <g className={styles.signal} stroke="#C4A574" strokeLinecap="round" fill="none">
          <path d="M164 46 Q182 32 200 46" strokeWidth="1.3" opacity="0.7" />
          <path d="M156 38 Q182 18 208 38" strokeWidth="1.1" opacity="0.4" />
        </g>
        <path d="M84 112 Q114 70 152 62" stroke="rgba(196,165,116,0.55)" strokeWidth="1.2" strokeDasharray="2 6" strokeLinecap="round" />

        {/* Paper plane launching a message */}
        <g className={styles.plane}>
          <path d="M148 60 L202 40 L180 94 L169 72 Z" fill="#080706" stroke="#F0EDE8" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M148 60 L169 72 L202 40 M169 72 L180 94" stroke="#C4A574" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Floating person — different pose from the hero coder */}
        <g className={styles.bob}>
          <circle cx="58" cy="76" r="12" stroke="#F0EDE8" strokeWidth="1.6" />
          <path d="M46 73 Q54 60 69 66" stroke="#F0EDE8" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M46 76 Q46 61 59 59 Q71 59 71 73" stroke="#C4A574" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M52 89 L50 95 M64 89 L66 95" stroke="#F0EDE8" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M50 95 Q58 99 66 95 L78 104 Q82 122 76 134 Q58 140 44 132 Q42 114 48 104 Z" stroke="#F0EDE8" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M52 96 Q58 104 64 96" stroke="#C4A574" strokeWidth="1.2" strokeLinecap="round" />
          <path className={styles.arm} d="M75 103 Q92 92 108 78" stroke="#F0EDE8" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="110" cy="76" r="2.4" fill="#080706" stroke="#C4A574" strokeWidth="1.1" />
          <path d="M50 133 Q68 146 92 138 Q104 133 112 142" stroke="#F0EDE8" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M60 137 Q78 149 98 146 Q108 145 116 151" stroke="rgba(240,237,232,0.55)" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        {/* Floating message draft card */}
        <g className={styles.card}>
          <rect x="118" y="118" width="74" height="44" rx="3" fill="#070605" stroke="rgba(196,165,116,0.55)" strokeWidth="1.2" />
          <circle cx="125" cy="125" r="1.3" fill="#C4A574" />
          <circle cx="130" cy="125" r="1.3" fill="rgba(240,237,232,0.35)" />
          <circle cx="135" cy="125" r="1.3" fill="rgba(240,237,232,0.35)" />
          <path d="M124 136 H172 M124 143 H158 M124 150 H142" stroke="rgba(240,237,232,0.55)" strokeWidth="1.3" strokeLinecap="round" />
          <path className={styles.caret} d="M146 147 V154" stroke="#C4A574" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
