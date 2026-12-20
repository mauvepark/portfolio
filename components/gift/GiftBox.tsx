import styles from './GiftBox.module.css';

/** A small pencil gift box in the footer. Hidden until there is something to open (INN_URL). */
export function GiftBox() {
  if (!process.env.INN_URL && process.env.NODE_ENV === 'production') return null;
  return (
    <a className={styles.gift} href="/inn" aria-label="A small gift" rel="nofollow">
      <svg viewBox="0 0 52 56" aria-hidden="true">
        <g fill="none" stroke="var(--graphite)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 27 L9 52 L43 51 L44 27" fill="var(--card)" />
          <path d="M4 18 L48 17 L48 27 L4 28 Z" fill="var(--card)" />
          <path className={styles.ribbon} d="M26 18 L26 51 M26 17 C16 2 7 5 10 12 C12 17 20 17 26 17 C32 17 41 16 43 11 C45 4 36 2 26 17" />
        </g>
      </svg>
    </a>
  );
}
