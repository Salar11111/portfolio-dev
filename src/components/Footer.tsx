import { PERSON } from '@/lib/data';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.name}>{PERSON.name}</span>
        <nav className={styles.links} aria-label="Footer">
          <a href={PERSON.mailto}>{PERSON.email}</a>
          <a href={PERSON.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={PERSON.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="#home">Back to top</a>
        </nav>
        <span className={styles.copy}>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
