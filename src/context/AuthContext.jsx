import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const BACKEND_URL = (
  import.meta.env.VITE_API_URL || ''
).replace(/\/$/, '');

const AuthContext = createContext(null);

const parseJsonSafe = async (res) => {
  try {
    const text = await res.text();
    if (!text || !text.trim()) return null;
    return JSON.parse(text);
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Check current session from HttpOnly cookie
  const checkAuth = useCallback(async () => {
    try {
      setIsLoading(true);
      const res = await fetch(`${BACKEND_URL}/api/auth/me`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      });

      const data = await parseJsonSafe(res);

      if (res.ok && data?.success && data?.user) {
        setUser(data.user);
        setAuthError(null);
      } else {
        setUser(null);
      }
    } catch (err) {
      console.warn('[SpendWise Auth] Unable to contact auth service:', err.message);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  // Login action
  const login = async (email, password) => {
    setAuthError(null);
    try {
      const res = await fetch(`${BACKEND_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password })
      });

      const data = await parseJsonSafe(res);

      if (!res.ok) {
        const message =
          data?.message ||
          data?.error ||
          (res.status >= 500
            ? `Authentication service unavailable (HTTP ${res.status}). Please ensure the backend server is running.`
            : `Login failed (HTTP ${res.status}). Please check your credentials.`);
        setAuthError(message);
        throw new Error(message);
      }

      if (!data?.user) {
        const message = 'Unexpected empty response from authentication server.';
        setAuthError(message);
        throw new Error(message);
      }

      setUser(data.user);
      return data.user;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  // Register action
  const register = async ({ fullName, email, password, confirmPassword }) => {
    setAuthError(null);
    try {
      const res = await fetch(`${BACKEND_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ fullName, email, password, confirmPassword })
      });

      const data = await parseJsonSafe(res);

      if (!res.ok) {
        const message =
          data?.message ||
          data?.error ||
          (res.status >= 500
            ? `Registration service unavailable (HTTP ${res.status}). Please ensure the backend server is running.`
            : `Registration failed (HTTP ${res.status}). Please check the provided information.`);
        setAuthError(message);
        throw new Error(message);
      }

      if (!data?.user) {
        const message = 'Unexpected empty response from registration server.';
        setAuthError(message);
        throw new Error(message);
      }

      setUser(data.user);
      return data.user;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  // Logout action
  const logout = async () => {
    try {
      await fetch(`${BACKEND_URL}/api/auth/logout`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      });
    } catch (err) {
      console.warn('[SpendWise Auth] Logout error:', err.message);
    } finally {
      setUser(null);
      setAuthError(null);
    }
  };

  const value = {
    user,
    isAuthenticated: Boolean(user),
    isLoading,
    authError,
    setAuthError,
    login,
    register,
    logout,
    checkAuth
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
