import { PERSON, FACTS } from '@/lib/data';
import ClipReveal from './ClipReveal';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <ClipReveal direction="right" className={styles.header}>
          <span className={styles.kicker}>02 — About</span>
          <h2 className={styles.sectionTitle}>The person behind the repos.</h2>
        </ClipReveal>

        <div className={styles.grid}>
          <div className={styles.left}>
            <div className={styles.facts}>
              {FACTS.map((f, i) => (
                <ClipReveal
                  key={f.label}
                  delay={i * 70}
                  direction="up"
                  className={styles.factCell}
                >
                  <div className={styles.fact}>
                    <span className={styles.factValue}>{f.value}</span>
                    <span className={styles.factLabel}>{f.label}</span>
                  </div>
                </ClipReveal>
              ))}
            </div>
          </div>

          <div className={styles.right}>
            <ClipReveal delay={80} direction="up">
              <p className={styles.bio}>{PERSON.bio}</p>
              <p className={styles.bio2}>{PERSON.bio2}</p>
            </ClipReveal>

            <ClipReveal delay={160} direction="up" className={styles.meta}>
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>Based in</span>
                <span className={styles.metaVal}>{PERSON.location}</span>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>Contact</span>
                <a href={PERSON.mailto} className={styles.metaLink}>{PERSON.email}</a>
              </div>
              <div className={styles.socials}>
                <span className={styles.metaKey}>Elsewhere</span>
                <div className={styles.socialLinks}>
                  <a href={PERSON.github} target="_blank" rel="noopener noreferrer" className={styles.metaLink}>GitHub</a>
                  <span className={styles.dot} aria-hidden="true">·</span>
                  <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer" className={styles.metaLink}>LinkedIn</a>
                  <span className={styles.dot} aria-hidden="true">·</span>
                  <a href={PERSON.twitter} target="_blank" rel="noopener noreferrer" className={styles.metaLink}>X</a>
                  <span className={styles.dot} aria-hidden="true">·</span>
                  <a href={PERSON.instagram} target="_blank" rel="noopener noreferrer" className={styles.metaLink}>Instagram</a>
                </div>
              </div>
            </ClipReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
