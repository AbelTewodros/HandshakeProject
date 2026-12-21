import Icon from './Icon.jsx';
import styles from './AtAGlance.module.css';

// Underlines follow the reference: pay and work mode are links, location and job type are plain.
export default function AtAGlance({ job }) {
  const rows = [
    { icon: 'money', primary: job.pay, underlinePrimary: true },
    { icon: 'pin', primary: job.location, secondary: job.workMode, underlineSecondary: true },
    { icon: 'jobs', primary: job.type, secondary: job.dates },
  ];

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>At a glance</h2>
      <ul className={styles.list}>
        {rows.map((row) => (
          <li key={row.icon} className={styles.row}>
            <Icon name={row.icon} size={24} className={styles.icon} />
            <div>
              <div className={`${styles.primary} ${row.underlinePrimary ? styles.underline : ''}`}>
                {row.primary}
              </div>
              {row.secondary && (
                <div className={styles.secondary}>
                  <span className={row.underlineSecondary ? styles.underline : ''}>{row.secondary}</span>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
