import { create } from 'zustand';
import type { Payment, PaymentStatus, PaymentSummary } from '../types';
import { fetchPayments } from '../api/client';

interface PaymentState {
  payments: Payment[];
  loading: boolean;
  error: string | null;
  filter: PaymentStatus;
  setFilter: (status: PaymentStatus) => void;
  load: (status?: PaymentStatus) => Promise<void>;
  summary: () => PaymentSummary;
}

export const usePaymentStore = create<PaymentState>((set, get) => ({
  payments: [],
  loading: false,
  error: null,
  filter: '',

  setFilter: (status: PaymentStatus) => {
    set({ filter: status });
    get().load(status);
  },

  load: async (status?: PaymentStatus) => {
    set({ loading: true, error: null });
    try {
      const data = await fetchPayments(status || undefined);
      set({ payments: data, loading: false });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to load payments';
      set({ error: msg, loading: false });
    }
  },

  summary: () => {
    const { payments } = get();
    const totalAmount = payments.reduce((acc, p) => acc + parseFloat(p.amount || '0'), 0);
    return {
      total: payments.length,
      completed: payments.filter((p) => p.status === 'completed').length,
      processing: payments.filter((p) => p.status === 'processing').length,
      failed: payments.filter((p) => p.status === 'failed').length,
      totalAmount,
    };
  },
}));
