import { usePaymentStore } from '../store/payments';
import StatusBadge from './StatusBadge';
import styles from './PaymentTable.module.css';

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { day: '2-digit', month: 'short', year: 'numeric' }) +
    ' ' +
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

function formatAmount(amount: string) {
  const num = parseFloat(amount);
  if (isNaN(num)) return amount;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(num);
}

export default function PaymentTable() {
  const { payments, loading, error } = usePaymentStore();

  if (loading) {
    return (
      <div className={styles.stateContainer}>
        <div className={styles.loadingSpinner} />
        <p className={styles.stateText}>Loading payments...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.stateContainer}>
        <div className={styles.errorIcon}>!</div>
        <p className={styles.stateText}>{error}</p>
      </div>
    );
  }

  if (payments.length === 0) {
    return (
      <div className={styles.stateContainer}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M8 15s1.5-2 4-2 4 2 4 2" />
          <line x1="9" y1="9" x2="9.01" y2="9" />
          <line x1="15" y1="9" x2="15.01" y2="9" />
        </svg>
        <p className={styles.stateText}>No payments found</p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.th}>Payment ID</th>
            <th className={styles.th}>Merchant</th>
            <th className={styles.th}>Date</th>
            <th className={styles.th + ' ' + styles.right}>Amount</th>
            <th className={styles.th}>Status</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p, i) => (
            <tr key={p.id} className={styles.row} style={{ animationDelay: `${i * 20}ms` }}>
              <td className={styles.td}>
                <span className={styles.paymentId}>{p.id}</span>
              </td>
              <td className={styles.td}>{p.merchant}</td>
              <td className={styles.td + ' ' + styles.muted}>{formatDate(p.created_at)}</td>
              <td className={styles.td + ' ' + styles.right + ' ' + styles.amount}>
                {formatAmount(p.amount)}
              </td>
              <td className={styles.td}>
                <StatusBadge status={p.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={styles.footer}>
        Showing {payments.length} transaction{payments.length !== 1 ? 's' : ''}
      </div>
    </div>
  );
}
