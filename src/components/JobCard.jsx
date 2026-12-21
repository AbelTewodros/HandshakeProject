import { formatPostedAge } from '../lib/format.js';
import CompanyLogo from './CompanyLogo.jsx';
import Icon from './Icon.jsx';
import JobBadge from './JobBadge.jsx';
import styles from './JobCard.module.css';

export default function JobCard({ job, badge, selected, onSelect }) {
  return (
    <article
      className={`${styles.card} ${selected ? styles.selected : ''}`}
      // Buttons inside the card (save, hide, badge info) shouldn't also select it.
      onClick={(e) => !e.target.closest('button') && onSelect(job.id)}
    >
      <CompanyLogo name={job.company} />
      <div className={styles.body}>
        <div className={styles.company}>{job.company}</div>
        <h3 className={styles.title}>{job.title}</h3>
        <div className={styles.details}>
          {job.pay} · {job.type}
        </div>
        <div className={styles.meta}>
          {job.location} · {formatPostedAge(job.postedDaysAgo)}
        </div>
        {badge && (
          <div className={styles.badge}>
            <JobBadge badge={badge} />
          </div>
        )}
      </div>
      <div className={styles.actions}>
        <button aria-label="Save job" data-out-of-scope>
          <Icon name="bookmark" size={18} />
        </button>
        <button aria-label="Hide job" data-out-of-scope>
          <Icon name="close" size={18} />
        </button>
      </div>
    </article>
  );
}
