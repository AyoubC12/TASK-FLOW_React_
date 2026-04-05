import type { User } from './authSlice';

export type { User } from './authSlice';

/** Kept for components that still dispatch plain action objects via `useAuth`. */
export type AuthAction =
  | { type: 'LOGIN_START' }
  | { type: 'LOGIN_SUCCESS'; payload: User }
  | { type: 'LOGIN_FAILURE'; payload: string }
  | { type: 'LOGOUT' };
