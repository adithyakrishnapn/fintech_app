import { createContext, useContext, useEffect, useState } from 'react';
import { signUp as apiSignUp, login as apiLogin } from '../services/authService.js';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [wallet, setWallet] = useState(null);

  const apiUrl = import.meta.env.VITE_API_URL;

  const refreshWallet = async () => {
    if (!apiUrl || !isAuthenticated) return;
    try {
      const res = await fetch(`${apiUrl}/auth/details`, {
        credentials: 'include',
      });
      if (res.ok) {
        const data = await res.json().catch(() => null);
        setWallet(data?.wallet ?? null);
      }
    } catch (err) {
      console.error('Wallet refresh failed:', err);
    }
  };

  const checkAuth = async () => {
    if (!apiUrl) {
      setIsAuthenticated(false);
      setIsLoading(false);
      setUser(null);
      setWallet(null);
      return;
    }

    try {
      const res = await fetch(`${apiUrl}/auth/details`, {
        credentials: 'include',
      });

      if (res.ok) {
        const data = await res.json().catch(() => null);
        // backend returns { user, wallet }
        setUser(data?.user ?? null);
        setWallet(data?.wallet ?? null);
        setIsAuthenticated(true);
      } else {
        setUser(null);
        setWallet(null);
        setIsAuthenticated(false);
      }
    } catch (err) {
      console.error('Auth check failed:', err);
      setUser(null);
      setWallet(null);
      setIsAuthenticated(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);


    // sign up new user; returns the raw response from API
    const signup = async (formData) => {
      return apiSignUp(formData);
    };
  // 🔹 call this to perform login with credentials
  const login = async (email, password) => {
    setIsLoading(true);
    try {
      const res = await apiLogin({ email, password });
      if (res && (res.status === 200 || res.status === 201)) {
        // verify auth state by calling /auth/me (cookie/session should be set)
        try {
          const me = await fetch(`${apiUrl}/auth/me`, { credentials: 'include' });
          if (me.ok) {
            // refresh details (user + wallet)
            await checkAuth();
            return true;
          }
          setUser(null);
          setWallet(null);
          setIsAuthenticated(false);
          return false;
        } catch (err) {
          setUser(null);
          setIsAuthenticated(false);
          return false;
        }
      }
      const msg = res?.data?.message || 'Login failed';
      const err = new Error(msg);
      err.response = res;
      throw err;
    } catch (err) {
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  // 🔹 call this on logout
  const logout = async () => {
    try {
      await fetch(`${apiUrl}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      });
    } catch (err) {
      console.error('Logout failed:', err);
    } finally {
      setIsAuthenticated(false);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        user,
        wallet,
        login,
        logout,
        signup,
        refreshWallet,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
