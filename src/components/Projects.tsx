'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PROJECTS } from '@/lib/data';
import ClipReveal from './ClipReveal';
import styles from './Projects.module.css';

const featured = PROJECTS[0];
const rest = PROJECTS.slice(1);

export default function Projects() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="projects" className={styles.section}>
      <div className="container">
        <ClipReveal direction="right" className={styles.header}>
          <span className={styles.kicker}>01 — Selected work</span>
          <h2 className={styles.sectionTitle}>Work that holds up.</h2>
        </ClipReveal>

        <ClipReveal direction="up">
          <div className={styles.featurePad}>
          <article className={styles.feature}>
            <div className={styles.frame} style={{ background: featured.accent }}>
              <div className={styles.chrome}>
                <span className={styles.dots} aria-hidden>
                  <i /><i /><i />
                </span>
                <span className={styles.chromeLabel}>{featured.title.toLowerCase()}</span>
              </div>
              <div className={styles.stage}>
                <Image
                  src="/projects/harbor-school.png"
                  alt="Harbor School management suite landing page"
                  fill
                  sizes="(max-width: 900px) 92vw, 55vw"
                  className={styles.screenshot}
                  priority
                />
              </div>
            </div>

            <div className={styles.featureCopy}>
              <p className={styles.featureMeta}>
                <span>{featured.year}</span>
                <span className={styles.sep} aria-hidden>·</span>
                <span>{featured.role}</span>
              </p>
              <h3 className={styles.featureTitle}>{featured.title}</h3>
              <p className={styles.featureSub}>{featured.subtitle}</p>
              <p className={styles.featureDesc}>{featured.description}</p>
              <p className={styles.outcome}>{featured.outcome}</p>
              <div className={styles.rowLinks}>
                <a href={featured.github} target="_blank" rel="noopener noreferrer" className={styles.link}>
                  <GitHubIcon /> Source
                </a>
                {featured.live ? (
                  <a href={featured.live} target="_blank" rel="noopener noreferrer" className={styles.linkPrimary}>
                    Live project <ExternalIcon />
                  </a>
                ) : null}
              </div>
            </div>
          </article>
          </div>
        </ClipReveal>

        <div className={styles.list}>
          {rest.map((p, i) => {
            const isOpen = open === p.id;
            return (
              <ClipReveal key={p.id} delay={i * 50} direction="up">
                <div className={`${styles.row} ${isOpen ? styles.rowOpen : ''}`}>
                  <button
                    className={styles.rowHead}
                    onClick={() => setOpen(isOpen ? null : p.id)}
                    aria-expanded={isOpen}
                    aria-controls={`proj-${p.id}`}
                  >
                    <span className={styles.rowNum}>{p.id}</span>
                    <span className={styles.rowInfo}>
                      <span className={styles.rowTitle}>{p.title}</span>
                      <span className={styles.rowSub}>{p.subtitle}</span>
                    </span>
                    <span className={styles.rowRole}>{p.role}</span>
                    <span className={styles.rowYear}>{p.year}</span>
                    <span className={`${styles.rowChevron} ${isOpen ? styles.chevronUp : ''}`} aria-hidden>
                      <ChevronIcon />
                    </span>
                  </button>

                  <div
                    id={`proj-${p.id}`}
                    className={styles.rowBody}
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                    inert={!isOpen}
                  >
                    <div className={styles.rowBodyInner}>
                      <p className={styles.rowDesc}>{p.description}</p>
                      <p className={styles.outcome}>{p.outcome}</p>
                      <div className={styles.rowLinks}>
                        <a href={p.github} target="_blank" rel="noopener noreferrer" className={styles.link}>
                          <GitHubIcon /> Source
                        </a>
                        {p.live ? (
                          <a href={p.live} target="_blank" rel="noopener noreferrer" className={styles.linkPrimary}>
                            Live project <ExternalIcon />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </ClipReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ChevronIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.332-1.757-1.332-1.757-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.238 1.84 1.238 1.07 1.834 2.809 1.304 3.495.997.108-.776.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.31.468-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.604-.015 2.897-.015 3.293 0 .322.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}
function ExternalIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M2 10L10 2M10 2H5.5M10 2V6.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
