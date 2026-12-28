import type { Metadata } from 'next';
import Link from 'next/link';
import { PERSON } from '@/lib/data';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: `Page not found — ${PERSON.name}`,
  description: 'This address does not match a page on this site.',
};

export default function NotFound() {
  return (
    <main id="main" className={styles.main} tabIndex={-1}>
      <p className={styles.kicker}>404</p>
      <h1 className={styles.title}>This page is not here.</h1>
      <p className={styles.copy}>
        The address does not match a page on this site. Return to the portfolio to keep looking.
      </p>
      <div className={styles.actions}>
        <Link href="/" className={styles.primary}>
          Back to the portfolio
        </Link>
        <Link href="/enter" className={styles.secondary}>
          Open the door, or skip it
        </Link>
      </div>
    </main>
  );
}
