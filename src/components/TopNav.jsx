import Icon from './Icon.jsx';
import styles from './TopNav.module.css';

const TABS = ['Search', 'Saved'];

export default function TopNav({ notificationCount = 14, initials = 'AY' }) {
  return (
    <header className={styles.topNav}>
      <h1 className={styles.title}>Jobs</h1>
      <nav className={styles.tabs}>
        {TABS.map((tab) => (
          <a key={tab} href="#" className={`${styles.tab} ${tab === 'Search' ? styles.activeTab : ''}`}>
            {tab}
          </a>
        ))}
      </nav>
      <div className={styles.actions}>
        <button className={styles.bell} aria-label="Notifications">
          <Icon name="bell" size={22} />
          <span className={styles.count}>{notificationCount}</span>
        </button>
        <span className={styles.avatar}>{initials}</span>
      </div>
    </header>
  );
}
