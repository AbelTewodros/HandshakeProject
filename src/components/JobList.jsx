import Icon from './Icon.jsx';
import JobCard from './JobCard.jsx';
import styles from './JobList.module.css';

export default function JobList({ jobs, badgesById, selectedId, onSelect }) {
  return (
    <section className={styles.list}>
      <div className={styles.header}>
        <span className={styles.count}>
          {jobs.length} {jobs.length === 1 ? 'job' : 'jobs'} found
        </span>
        <label className={styles.sort}>
          Sort by
          <button className={styles.sortButton} data-out-of-scope>
            Most relevant
            <Icon name="chevronDown" size={14} />
          </button>
        </label>
      </div>
      {jobs.length === 0 && <p className={styles.empty}>No jobs match these shortcuts.</p>}
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          badge={badgesById[job.id]}
          selected={job.id === selectedId}
          onSelect={onSelect}
        />
      ))}
    </section>
  );
}
