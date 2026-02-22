import type { PaymentStatus } from '../types';
import styles from './StatusFilter.module.css';

interface Props {
  value: PaymentStatus;
  onChange: (status: PaymentStatus) => void;
}

const OPTIONS: { label: string; value: PaymentStatus }[] = [
  { label: 'All', value: '' },
  { label: 'Completed', value: 'completed' },
  { label: 'Processing', value: 'processing' },
  { label: 'Failed', value: 'failed' },
];

export default function StatusFilter({ value, onChange }: Props) {
  return (
    <div className={styles.filter}>
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          className={`${styles.btn} ${value === opt.value ? styles.active : ''} ${opt.value ? styles[opt.value] : ''}`}
          onClick={() => onChange(opt.value)}
        >
          {opt.value && <span className={styles.dot} />}
          {opt.label}
        </button>
      ))}
    </div>
  );
}
