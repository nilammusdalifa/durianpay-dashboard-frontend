import styles from './StatusBadge.module.css';

interface Props {
  status: string;
}

export default function StatusBadge({ status }: Props) {
  return (
    <span className={`${styles.badge} ${styles[status] ?? ''}`}>
      <span className={styles.dot} />
      {status}
    </span>
  );
}
