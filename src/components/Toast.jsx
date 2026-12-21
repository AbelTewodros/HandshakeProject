import { useEffect } from 'react';
import styles from './Toast.module.css';

const TOAST_MS = 3500;

export default function Toast({ message, onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, TOAST_MS);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className={styles.toast} role="status">
      {message}
    </div>
  );
}
