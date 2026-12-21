import styles from './JobDescription.module.css';

export default function JobDescription({ job }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Job description</h2>
      <p className={styles.text}>{job.description}</p>

      <h3 className={styles.subheading}>Responsibilities</h3>
      <ul className={styles.list}>
        {job.responsibilities.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h3 className={styles.subheading}>Qualifications</h3>
      <ul className={styles.list}>
        {job.qualifications.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
