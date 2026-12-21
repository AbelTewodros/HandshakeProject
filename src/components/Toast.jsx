import { useEffect } from 'react';
import styles from './Toast.module.css';

const DEFAULT_MS = 3500;

// action: optional { label, onClick } rendered as a button inside the toast.
export default function Toast({ message, duration = DEFAULT_MS, action, onDone }) {
  useEffect(() => {
    const timer = setTimeout(onDone, duration);
    return () => clearTimeout(timer);
  }, [duration, onDone]);

  return (
    <div className={styles.toast} role="status">
      <span>{message}</span>
      {action && (
        <button className={styles.action} onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}
