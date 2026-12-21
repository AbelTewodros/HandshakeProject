import { useEffect, useId, useRef, useState } from 'react';
import { CHECKIN_ANSWERS } from '../lib/checkins.js';
import CompanyLogo from './CompanyLogo.jsx';
import Icon from './Icon.jsx';
import styles from './CheckInPrompt.module.css';

// Native <dialog> + showModal() gives focus trapping, Escape-to-close and a
// backdrop without adding a modal library.
export default function CheckInPrompt({ job, appliedDaysAgo, onSubmit, onDismiss }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const [answer, setAnswer] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    return () => dialog.open && dialog.close();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (answer) onSubmit(answer);
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onDismiss();
      }}
      // Clicks on the backdrop land on the <dialog> element itself.
      onClick={(e) => e.target === e.currentTarget && onDismiss()}
    >
      <form className={styles.body} onSubmit={handleSubmit}>
        <button type="button" className={styles.close} aria-label="Close" onClick={onDismiss}>
          <Icon name="close" size={18} />
        </button>

        <div className={styles.job}>
          <CompanyLogo name={job.company} size={40} />
          <div>
            <div className={styles.company}>{job.company}</div>
            <div className={styles.jobTitle}>{job.title}</div>
          </div>
        </div>

        <h2 id={titleId} className={styles.title}>
          Have you heard back from {job.company}?
        </h2>
        <p className={styles.subtitle}>
          You applied externally {appliedDaysAgo} days ago. Your anonymous answer helps other
          students know which employers respond.
        </p>

        <fieldset className={styles.options}>
          <legend className={styles.srOnly}>Your answer</legend>
          {CHECKIN_ANSWERS.map((option) => (
            <label
              key={option.value}
              className={`${styles.option} ${answer === option.value ? styles.selected : ''}`}
            >
              <input
                type="radio"
                name="checkin"
                value={option.value}
                checked={answer === option.value}
                onChange={() => setAnswer(option.value)}
              />
              {option.label}
            </label>
          ))}
        </fieldset>

        <div className={styles.actions}>
          <button type="button" className={styles.secondary} onClick={onDismiss}>
            Not now
          </button>
          <button type="submit" className={styles.primary} disabled={!answer}>
            Submit
          </button>
        </div>
      </form>
    </dialog>
  );
}
