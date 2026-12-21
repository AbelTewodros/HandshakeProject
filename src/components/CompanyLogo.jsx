import styles from './CompanyLogo.module.css';

// No real logos in the mock data, so render a lettered tile with a stable tint per company.
const TINTS = ['#e8f0fe', '#fde8e8', '#e6f6ec', '#fff4dc', '#efe8fd', '#e3f5f7'];

function tintFor(name) {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return TINTS[hash % TINTS.length];
}

export default function CompanyLogo({ name }) {
  return (
    <div className={styles.logo} style={{ background: tintFor(name) }} aria-hidden="true">
      {name.charAt(0)}
    </div>
  );
}
