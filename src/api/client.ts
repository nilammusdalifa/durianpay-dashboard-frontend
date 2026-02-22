import axios from 'axios';
import type { Payment, User } from '../types';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Inject JWT token on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('dp_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// On 401, clear storage and redirect — but only if not already on /login
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && !window.location.pathname.includes('/login')) {
      localStorage.removeItem('dp_token');
      localStorage.removeItem('dp_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export async function login(email: string, password: string): Promise<User> {
  const res = await api.post<User>('/dashboard/v1/auth/login', { email, password });
  return res.data;
}

export async function fetchPayments(status?: string): Promise<Payment[]> {
  const params: Record<string, string> = {};
  if (status) params.status = status;
  const res = await api.get<{ payments: Payment[] }>('/dashboard/v1/payments', { params });
  return res.data.payments ?? [];
}