import Icon from './Icon.jsx';
import styles from './FilterBar.module.css';

const DROPDOWNS = ['UCR collections', 'Location', 'Job type'];

export default function FilterBar() {
  return (
    <div className={styles.filterBar}>
      <label className={styles.search}>
        <Icon name="search" size={18} />
        <input type="text" placeholder="Describe a job you want" />
      </label>
      {DROPDOWNS.map((label) => (
        <button key={label} className={styles.button} data-out-of-scope>
          {label}
          <Icon name="chevronDown" size={14} />
        </button>
      ))}
      <button className={styles.button} data-out-of-scope>
        <Icon name="sliders" size={16} />
        Filters
      </button>
      <button className={`${styles.button} ${styles.clear}`} data-out-of-scope>Clear all</button>
    </div>
  );
}
