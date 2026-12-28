'use client';

import { useEffect, useRef, useState } from 'react';
import { PERSON } from '@/lib/data';
import ClipReveal from './ClipReveal';
import ContactFloat from './ContactFloat';
import SectionKicker from './SectionKicker';
import styles from './Contact.module.css';

export default function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const [mailHint, setMailHint] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PERSON.email);
      setCopyState('copied');
      if (timer.current !== null) clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopyState('idle'), 2500);
    } catch {
      setCopyState('error');
    }
  }

  return (
    <section id="contact" className={styles.section}>
      <ContactFloat />
      <div className="container">
        <ClipReveal direction="right" className={styles.bigCta}>
          <SectionKicker>Contact</SectionKicker>
          <h2 className={styles.bigHeading}>
            Open to<br />
            <span className={styles.bigAccent}>work.</span>
          </h2>
          <p className={styles.bigSub}>
            Write about a role-based web app, a dashboard, or a full-time seat.
          </p>
        </ClipReveal>

        <div className={styles.grid}>
          <ClipReveal delay={80} direction="up" className={styles.details}>
            <a href={PERSON.mailto} className={styles.emailLink} onClick={() => setMailHint(true)}>
              {PERSON.email}
            </a>
            <div className={styles.socials}>
              <a href={PERSON.github} target="_blank" rel="noopener noreferrer" className={styles.social}>
                <GitHubIcon /> GitHub
              </a>
              <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer" className={styles.social}>
                <LinkedInIcon /> LinkedIn
              </a>
            </div>
            <p className={styles.elsewhereLabel}>Elsewhere</p>
            <div className={styles.socials}>
              <a href={PERSON.twitter} target="_blank" rel="noopener noreferrer" className={`${styles.social} ${styles.socialQuiet}`}>
                <XIcon /> X
              </a>
              <a href={PERSON.instagram} target="_blank" rel="noopener noreferrer" className={`${styles.social} ${styles.socialQuiet}`}>
                <InstagramIcon /> Instagram
              </a>
            </div>
          </ClipReveal>

          <ClipReveal delay={140} direction="up">
            <div className={styles.direct}>
              <p className={styles.directText}>
                The fastest way to reach me is email — it opens straight in your mail app with a prefilled address.
              </p>
              <div className={styles.actions}>
                <a href={PERSON.mailto} className={styles.ctaButton} onClick={() => setMailHint(true)}>
                  Write to me <ExternalIcon />
                </a>
                <button type="button" onClick={copyEmail} className={styles.copyButton}>
                  {copyState === 'copied' ? 'Copied ✓' : 'Copy address'}
                </button>
              </div>
              <p className={styles.status} role="status" aria-live="polite">
                {copyState === 'copied' ? 'Email address copied to clipboard.' : ''}
                {copyState === 'error' ? 'Could not copy the address. Select it above and copy it yourself.' : ''}
                {mailHint && copyState === 'idle' ? 'If your mail app did not open, copy the address.' : ''}
              </p>
            </div>
          </ClipReveal>
        </div>
      </div>
    </section>
  );
}

function ExternalIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
      <path d="M2 10L10 2M10 2H5.5M10 2V6.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function GitHubIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.332-1.757-1.332-1.757-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.238 1.84 1.238 1.07 1.834 2.809 1.304 3.495.997.108-.776.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.31.468-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.047.138 3.006.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.604-.015 2.897-.015 3.293 0 .322.216.694.825.576C20.565 21.796 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>;
}
function LinkedInIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;
}
function XIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>;
}
function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}
