import styles from './ShortcutBar.module.css';

const SHORTCUTS = [
  { emoji: '🌱', label: 'No experience required' },
  { emoji: '🤫', label: 'Under 10 applicants' },
  { emoji: '☀️', label: 'Summer 2027 Internships' },
  { emoji: '🏫', label: 'On campus' },
  { emoji: '🌎', label: 'Open to US visa sponsorship' },
];

export default function ShortcutBar() {
  return (
    <div className={styles.shortcutBar}>
      <span className={styles.label}>Shortcuts</span>
      {SHORTCUTS.map(({ emoji, label }) => (
        <button key={label} className={styles.chip} data-out-of-scope>
          <span aria-hidden="true">{emoji}</span>
          {label}
        </button>
      ))}
    </div>
  );
}
