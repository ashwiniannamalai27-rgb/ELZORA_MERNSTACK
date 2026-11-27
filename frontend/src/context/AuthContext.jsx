import { createContext, useContext, useState } from 'react';
import { loginUser, registerUser, verifyOtpApi } from '../services/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('elzoraUser');
      return saved && saved !== 'undefined' ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => {
    const savedToken = localStorage.getItem('elzoraToken');
    return savedToken && savedToken !== 'undefined' ? savedToken : '';
  });

  const saveSession = (userData, jwtToken) => {
    if (jwtToken) {
      localStorage.setItem('elzoraToken', jwtToken);
      setToken(jwtToken);
    }
    if (userData) {
      localStorage.setItem('elzoraUser', JSON.stringify(userData));
      setUser(userData);
    }
  };

  const login = async (email, password) => {
    const res = await loginUser({ email, password });
    if (!res.data.otpRequired && res.data.token) {
      saveSession(res.data.user, res.data.token);
    }
    return res.data;
  };

  const register = async (formData) => {
    const res = await registerUser(formData);
    return res.data;
  };

  const verifyOtp = async (email, otp) => {
    const res = await verifyOtpApi({ email, otp });
    if (res.data.token) {
      saveSession(res.data.user, res.data.token);
    }
    return res.data;
  };

  const updateLocalUser = (updates) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      localStorage.setItem('elzoraUser', JSON.stringify(updated));
      return updated;
    });
  };

  const logout = () => {
    localStorage.removeItem('elzoraUser');
    localStorage.removeItem('elzoraToken');
    setUser(null);
    setToken('');
  };

  return (
    <AuthContext.Provider
      value={{ user, token, login, register, verifyOtp, logout, updateLocalUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);