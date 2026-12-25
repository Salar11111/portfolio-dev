import { PERSON } from '@/lib/data';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.wordmarkWrap}`}>
        <p className={styles.wordmark} aria-hidden>{PERSON.name}</p>
      </div>
      <div className={`container ${styles.inner}`}>
        <span className={styles.name}>{PERSON.name}</span>
        <span className={styles.copy}>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
