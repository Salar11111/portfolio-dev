import styles from './SectionKicker.module.css';

export default function SectionKicker({ children }: { children: string }) {
  return (
    <span className={styles.kicker}>
      <span>{children}</span>
      <span className={styles.rule} aria-hidden />
    </span>
  );
}
