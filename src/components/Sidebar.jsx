import Icon from './Icon.jsx';
import styles from './Sidebar.module.css';

const PRIMARY = [
  { icon: 'home', label: 'Home' },
  { icon: 'jobs', label: 'Jobs', active: true },
  { icon: 'career', label: 'Career center' },
  { icon: 'sparkle', label: 'Jobs toolkit', tag: 'Beta' },
];
const SECONDARY = [
  { icon: 'inbox', label: 'Inbox' },
  { icon: 'calendar', label: 'Events' },
  { icon: 'people', label: 'People' },
  { icon: 'employers', label: 'Employers' },
  { icon: 'feed', label: 'Feed' },
];
const TERTIARY = [
  { icon: 'ladder', label: 'AI Skills Studio', dot: true },
  { icon: 'rocket', label: 'Showcase' },
];

function NavGroup({ items }) {
  return (
    <ul className={styles.group}>
      {items.map((item) => (
        <li key={item.label}>
          <a
            href="#"
            className={`${styles.item} ${item.active ? styles.active : ''}`}
            data-out-of-scope={!item.active || undefined}
          >
            <Icon name={item.icon} size={22} />
            <span>{item.label}</span>
            {item.tag && <span className={styles.tag}>{item.tag}</span>}
            {item.dot && <span className={styles.dot} />}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>H</div>
      <nav className={styles.nav}>
        <NavGroup items={PRIMARY} />
        <hr className={styles.divider} />
        <NavGroup items={SECONDARY} />
        <hr className={styles.divider} />
        <NavGroup items={TERTIARY} />
      </nav>
      <div className={styles.footer}>
        <button className={styles.setup} data-out-of-scope>
          <span className={styles.ring} />
          Finish setup
          <Icon name="chevronRight" size={18} className={styles.setupArrow} />
        </button>
        <button className={styles.getApp} data-out-of-scope>
          <Icon name="qr" size={16} />
          Get the app
        </button>
      </div>
    </aside>
  );
}
