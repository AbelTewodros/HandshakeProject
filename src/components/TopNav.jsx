import Icon from './Icon.jsx';
import styles from './TopNav.module.css';

const TABS = ['Search', 'Saved'];

export default function TopNav({ notificationCount = 14, initials = 'AY' }) {
  return (
    <header className={styles.topNav}>
      <h1 className={styles.title}>Jobs</h1>
      <nav className={styles.tabs}>
        {TABS.map((tab) => (
          <a
            key={tab}
            href="#"
            className={`${styles.tab} ${tab === 'Search' ? styles.activeTab : ''}`}
            data-out-of-scope={tab !== 'Search' || undefined}
          >
            {tab}
          </a>
        ))}
      </nav>
      <div className={styles.actions}>
        <span className={styles.prototype} title="This is a prototype. All people, applications and check-ins are invented.">
          Prototype · made-up data
        </span>
        <button className={styles.bell} aria-label="Notifications" data-out-of-scope>
          <Icon name="bell" size={22} />
          <span className={styles.count}>{notificationCount}</span>
        </button>
        <span className={styles.avatar}>{initials}</span>
      </div>
    </header>
  );
}
