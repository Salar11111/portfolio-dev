import { SKILLS } from '@/lib/data';
import ClipReveal from './ClipReveal';
import SectionKicker from './SectionKicker';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className="container">
        <ClipReveal direction="right" className={styles.header}>
          <SectionKicker>Skills</SectionKicker>
          <h2 className={styles.sectionTitle}>The tools I reach for.</h2>
        </ClipReveal>

        <div className={styles.groups}>
          {SKILLS.map((g, i) => (
            <ClipReveal key={g.group} delay={i * 60} direction="up">
              <div className={styles.group}>
                <span className={styles.index}>0{i + 1}</span>
                <div className={styles.lead}>
                  <h3 className={styles.groupLabel}>{g.group}</h3>
                  <p className={styles.line}>{g.line}</p>
                </div>
                <div className={styles.itemCols}>
                  <ul className={styles.items}>
                    {g.items.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  {'also' in g && g.also ? (
                    <p className={styles.also}>
                      Also used: {g.also.join(', ')}
                    </p>
                  ) : null}
                </div>
              </div>
            </ClipReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
