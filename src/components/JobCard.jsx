import { formatPostedAge } from '../lib/format.js';
import ApplyBadge from './ApplyBadge.jsx';
import CompanyLogo from './CompanyLogo.jsx';
import Icon from './Icon.jsx';
import styles from './JobCard.module.css';

export default function JobCard({ job, selected, onSelect }) {
  return (
    <article
      className={`${styles.card} ${selected ? styles.selected : ''}`}
      onClick={() => onSelect(job.id)}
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
        <ApplyBadge job={job} />
      </div>
      <div className={styles.actions}>
        <button aria-label="Save job" onClick={(e) => e.stopPropagation()}>
          <Icon name="bookmark" size={18} />
        </button>
        <button aria-label="Hide job" onClick={(e) => e.stopPropagation()}>
          <Icon name="close" size={18} />
        </button>
      </div>
    </article>
  );
}
