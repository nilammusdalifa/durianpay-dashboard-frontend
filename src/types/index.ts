export interface Payment {
  id: string;
  merchant: string;
  status: 'completed' | 'processing' | 'failed';
  amount: string;
  created_at: string;
}

export interface User {
  email: string;
  role: 'cs' | 'operation';
  token: string;
}

export type PaymentStatus = 'completed' | 'processing' | 'failed' | '';

export interface PaymentFilters {
  status: PaymentStatus;
}

export interface PaymentSummary {
  total: number;
  completed: number;
  processing: number;
  failed: number;
  totalAmount: number;
}
