import { SKILLS } from '@/lib/data';
import ClipReveal from './ClipReveal';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section id="capabilities" className={styles.section}>
      <div className="container">
        <ClipReveal direction="right" className={styles.header}>
          <span className={styles.kicker}>04 — Capabilities</span>
          <h2 className={styles.sectionTitle}>The tools I reach for.</h2>
        </ClipReveal>

        <div className={styles.groups}>
          {SKILLS.map((g, i) => (
            <ClipReveal key={g.group} delay={i * 60} direction="up">
              <div className={styles.group}>
                <span className={styles.index}>0{i + 1}</span>
                <h3 className={styles.groupLabel}>{g.group}</h3>
                <ul className={styles.items}>
                  {g.items.map(item => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </ClipReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
