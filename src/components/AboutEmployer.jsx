import styles from './AboutEmployer.module.css';

export default function AboutEmployer({ job }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>About {job.company}</h2>
      <p className={styles.text}>{job.about}</p>
      <a href="#" className={styles.link} data-out-of-scope>
        Learn more about {job.company}
      </a>
    </section>
  );
}
