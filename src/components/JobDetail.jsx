import { getApplyButtonLabel, isExternalApply } from '../lib/badges.js';
import { formatPostedLong } from '../lib/format.js';
import AboutEmployer from './AboutEmployer.jsx';
import AtAGlance from './AtAGlance.jsx';
import CompanyLogo from './CompanyLogo.jsx';
import Icon from './Icon.jsx';
import JobBadge from './JobBadge.jsx';
import JobDescription from './JobDescription.jsx';
import styles from './JobDetail.module.css';

export default function JobDetail({ job, badge, onApplyExternal }) {
  if (!job) return <div className={styles.empty}>Select a job to see details</div>;

  return (
    <article className={styles.detail}>
      <header className={styles.employer}>
        <CompanyLogo name={job.company} size={56} />
        <div>
          <div className={styles.company}>{job.company}</div>
          <div className={styles.industry}>{job.industry}</div>
        </div>
      </header>

      <h1 className={styles.title}>{job.title}</h1>
      <p className={styles.posted}>{formatPostedLong(job.postedDaysAgo)}</p>
      {badge && (
        <div className={styles.badge}>
          <JobBadge badge={badge} />
        </div>
      )}

      <div className={styles.actions}>
        <button className={styles.secondary} data-out-of-scope>
          <Icon name="bookmark" size={18} />
          Save
        </button>
        <button className={styles.secondary} data-out-of-scope>
          Share
          <Icon name="chevronDown" size={16} />
        </button>
        <button
          className={styles.primary}
          // Only the external flow is built; Handshake's in-app apply stays out of scope.
          data-out-of-scope={!isExternalApply(job) || undefined}
          onClick={isExternalApply(job) ? () => onApplyExternal(job) : undefined}
        >
          {getApplyButtonLabel(job)}
          {isExternalApply(job) && <Icon name="external" size={16} />}
        </button>
        <button className={styles.more} aria-label="More options" data-out-of-scope>
          <Icon name="more" size={20} />
        </button>
      </div>
      <AtAGlance job={job} />
      <JobDescription job={job} />
      <AboutEmployer job={job} />
    </article>
  );
}
