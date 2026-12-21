import { useId } from 'react';
import Icon from './Icon.jsx';
import styles from './JobBadge.module.css';

// Renders a badge from src/lib/badges.js; all eligibility logic lives there.
export default function JobBadge({ badge }) {
  const tooltipId = useId();
  if (!badge) return null;

  return (
    <span className={styles.wrapper}>
      <span className={`${styles.badge} ${styles[badge.id]}`}>{badge.label}</span>
      <button
        className={styles.info}
        aria-label={`About "${badge.label}"`}
        aria-describedby={tooltipId}
        onClick={(e) => e.stopPropagation()}
      >
        <Icon name="info" size={15} />
        <span id={tooltipId} role="tooltip" className={styles.tooltip}>
          {badge.tooltip}
        </span>
      </button>
    </span>
  );
}
