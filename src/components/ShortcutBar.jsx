import styles from './ShortcutBar.module.css';

// Placeholder shortcuts; only "Responsive employers" is built.
const SHORTCUTS = [
  { emoji: '🌱', label: 'No experience required' },
  { emoji: '🤫', label: 'Under 10 applicants' },
  { emoji: '☀️', label: 'Summer 2027 Internships' },
  { emoji: '🏫', label: 'On campus' },
  { emoji: '🌎', label: 'Open to US visa sponsorship' },
];

export default function ShortcutBar({ responsiveOnly, onToggleResponsive }) {
  return (
    <div className={styles.shortcutBar}>
      <span className={styles.label}>Shortcuts</span>
      {/* First in the row so it's never clipped when the row scrolls horizontally. */}
      <button
        className={`${styles.chip} ${responsiveOnly ? styles.active : ''}`}
        aria-pressed={responsiveOnly}
        title="Employers active on Handshake recently, or where applicants report hearing back"
        onClick={onToggleResponsive}
      >
        <span aria-hidden="true">📬</span>
        Responsive employers
      </button>
      {SHORTCUTS.map(({ emoji, label }) => (
        <button key={label} className={styles.chip} data-out-of-scope>
          <span aria-hidden="true">{emoji}</span>
          {label}
        </button>
      ))}
    </div>
  );
}
