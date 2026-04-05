import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../../store';
import type { AuthAction } from './authReducer';
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
} from './authSlice';

export function useAuth() {
  const dispatch = useDispatch();
  const state = useSelector((s: RootState) => ({
    user: s.auth.user,
    loading: s.auth.loading,
    error: s.auth.error,
  }));

  const dispatchCompat = useCallback(
    (action: AuthAction) => {
      switch (action.type) {
        case 'LOGIN_START':
          dispatch(loginStart());
          break;
        case 'LOGIN_SUCCESS':
          dispatch(loginSuccess(action.payload));
          break;
        case 'LOGIN_FAILURE':
          dispatch(loginFailure(action.payload));
          break;
        case 'LOGOUT':
          dispatch(logout());
          break;
      }
    },
    [dispatch],
  );

  return { state, dispatch: dispatchCompat };
}
