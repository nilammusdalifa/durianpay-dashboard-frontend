import { create } from 'zustand';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User) => void;
  logout: () => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,

  setUser: (user: User) => {
    localStorage.setItem('dp_token', user.token);
    localStorage.setItem('dp_user', JSON.stringify(user));
    set({ user, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem('dp_token');
    localStorage.removeItem('dp_user');
    set({ user: null, isAuthenticated: false });
  },

  hydrate: () => {
    try {
      const raw = localStorage.getItem('dp_user');
      const token = localStorage.getItem('dp_token');
      if (raw && token) {
        const user = JSON.parse(raw) as User;
        set({ user, isAuthenticated: true });
      }
    } catch {
      // ignore malformed storage
    }
  },
}));