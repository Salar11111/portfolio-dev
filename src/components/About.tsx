import { COURSE, FACTS, PERSON } from '@/lib/data';
import AboutFigure from './AboutFigure';
import ClipReveal from './ClipReveal';
import SectionKicker from './SectionKicker';
import styles from './About.module.css';

const LINKS = [
  { label: 'Email', href: PERSON.mailto },
  { label: 'GitHub', href: PERSON.github, external: true },
  { label: 'LinkedIn', href: PERSON.linkedin, external: true },
];

export default function About() {
  return (
    <section id="about" className={styles.section}>
      <div className="container">
        <ClipReveal direction="right" className={styles.header}>
          <SectionKicker>About</SectionKicker>
          <h2 className={styles.sectionTitle}>Role-based systems and portals.</h2>
        </ClipReveal>

        <div className={styles.body}>
          <div className={styles.leadColumn}>
            <ClipReveal direction="up" className={styles.leadWrap}>
              <p className={styles.lead}>
                Most of the work is management portals and role-based systems: four-role school and hospital apps, practice dashboards, and workspace-scoped permissions.
              </p>
            </ClipReveal>
            <AboutFigure />
          </div>

          <div className={styles.detail}>
            <ClipReveal delay={80} direction="up" className={styles.followWrap}>
              <p className={styles.follow}>
                I design and ship full applications, from the interface through the API to the database. I care about the boundary between what a user can see and what the server lets them do.
              </p>
              <p className={styles.course}>
                {COURSE.role} at {COURSE.place}. {COURSE.line}
              </p>
            </ClipReveal>

            <ClipReveal delay={140} direction="up">
              <dl className={styles.facts}>
                {FACTS.map(f => (
                  <div key={f.label} className={styles.fact}>
                    <dt className={styles.factLabel}>{f.label}</dt>
                    <dd className={styles.factValue}>
                      {f.href ? (
                        <a
                          href={f.href}
                          className={styles.factLink}
                          {...(f.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        >
                          {f.value}
                        </a>
                      ) : (
                        f.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </ClipReveal>

            <ClipReveal delay={200} direction="up" className={styles.footerRow}>
              <ul className={styles.links}>
                {LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={styles.link}
                      {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a href="#contact" className={styles.pill}>
                Get in touch <span aria-hidden>↗</span>
              </a>
            </ClipReveal>
          </div>
        </div>
      </div>

      {/* A slow orbit echoing the door seal, behind the text. */}
      <svg className={styles.orbit} viewBox="0 0 180 180" fill="none" aria-hidden="true">
        <circle cx="90" cy="90" r="68" stroke="rgba(240,237,232,0.16)" strokeWidth="0.9" />
        <circle cx="90" cy="90" r="52" stroke="rgba(240,237,232,0.10)" strokeWidth="0.8" strokeDasharray="2 7" />
        <g className={styles.bead}>
          <circle cx="90" cy="22" r="5" fill="rgba(240,237,232,0.55)" />
          <circle cx="90" cy="22" r="9" stroke="rgba(240,237,232,0.25)" strokeWidth="0.8" />
        </g>
      </svg>
    </section>
  );
}
