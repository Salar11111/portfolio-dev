import { PERSON, FACTS } from '@/lib/data';
import ClipReveal from './ClipReveal';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.left}>
            <ClipReveal direction="right" className={styles.header}>
              <h2 className={styles.kicker}>02 — About</h2>
            </ClipReveal>

            <div className={styles.facts}>
              {FACTS.map((f, i) => (
                <ClipReveal key={f.label} delay={i * 70} direction="up">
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
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>GitHub</span>
                <a href={PERSON.github} target="_blank" rel="noopener noreferrer" className={styles.metaLink}>
                  {PERSON.githubLabel}
                </a>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>LinkedIn</span>
                <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer" className={styles.metaLink}>
                  {PERSON.linkedinLabel}
                </a>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>X</span>
                <a href={PERSON.twitter} target="_blank" rel="noopener noreferrer" className={styles.metaLink}>
                  x.com/SalarDoesWeb
                </a>
              </div>
              <div className={styles.metaRow}>
                <span className={styles.metaKey}>Instagram</span>
                <a href={PERSON.instagram} target="_blank" rel="noopener noreferrer" className={styles.metaLink}>
                  instagram.com/salardoeswebstuff
                </a>
              </div>
            </ClipReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
