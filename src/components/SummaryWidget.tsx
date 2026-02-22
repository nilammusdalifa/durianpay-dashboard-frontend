import { usePaymentStore } from '../store/payments';
import styles from './SummaryWidget.module.css';

interface StatCardProps {
  label: string;
  value: string | number;
  accent?: string;
  sub?: string;
}

function StatCard({ label, value, accent, sub }: StatCardProps) {
  return (
    <div className={styles.card} style={{ '--accent-color': accent } as React.CSSProperties}>
      <div className={styles.cardLabel}>{label}</div>
      <div className={styles.cardValue}>{value}</div>
      {sub && <div className={styles.cardSub}>{sub}</div>}
    </div>
  );
}

export default function SummaryWidget() {
  const summary = usePaymentStore((s) => s.summary());
  const loading = usePaymentStore((s) => s.loading);

  const formatAmount = (n: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n);

  if (loading) {
    return (
      <div className={styles.grid}>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className={styles.skeleton} />
        ))}
      </div>
    );
  }

  const successRate = summary.total > 0
    ? ((summary.completed / summary.total) * 100).toFixed(1)
    : '0';

  return (
    <div className={styles.grid}>
      <StatCard label="Total Payments" value={summary.total} accent="var(--accent)" />
      <StatCard label="Completed" value={summary.completed} accent="var(--green)" sub={`${successRate}% success rate`} />
      <StatCard label="Processing" value={summary.processing} accent="var(--amber)" />
      <StatCard label="Failed" value={summary.failed} accent="var(--red)" />
      <StatCard label="Total Volume" value={formatAmount(summary.totalAmount)} accent="var(--text-secondary)" />
    </div>
  );
}
