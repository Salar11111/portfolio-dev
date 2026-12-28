import { EXPERIENCE } from '@/lib/data';
import ClipReveal from './ClipReveal';
import ExperienceFigure from './ExperienceFigure';
import SectionKicker from './SectionKicker';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <section id="experience" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <ClipReveal direction="right" className={styles.heading}>
            <SectionKicker>Experience</SectionKicker>
            <h2 className={styles.sectionTitle}>Where the work happened.</h2>
          </ClipReveal>
          <ExperienceFigure />
        </div>

        <div className={styles.list}>
          {EXPERIENCE.map((item, i) => (
            <ClipReveal key={`${item.role}-${item.place}`} delay={i * 60} direction="up">
              <article className={styles.row}>
                <div className={styles.copy}>
                  <h3 className={styles.role}>{item.role}</h3>
                  <p className={styles.place}>{item.place}</p>
                  <p className={styles.line}>{item.line}</p>
                </div>
                <p className={styles.years}>{item.years}</p>
              </article>
            </ClipReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
