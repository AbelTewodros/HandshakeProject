import { getApplyBadge } from '../lib/badges.js';
import styles from './ApplyBadge.module.css';

export default function ApplyBadge({ job }) {
  const badge = getApplyBadge(job);
  if (!badge) return null;
  return <span className={`${styles.badge} ${styles[badge.variant]}`}>{badge.label}</span>;
}
