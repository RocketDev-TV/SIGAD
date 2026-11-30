import React, { createContext, useContext, useState } from 'react';
import { AuthUser } from '../types/sigad.types';
import { sigadApi } from '../services/api';

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem('sigad_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email: string, password: string) => {
    const res = await sigadApi.login(email, password);
    localStorage.setItem('sigad_token', res.accessToken);
    localStorage.setItem('sigad_user', JSON.stringify(res.usuario));
    setUser(res.usuario);
  };

  const logout = () => {
    localStorage.removeItem('sigad_token');
    localStorage.removeItem('sigad_user');
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
};
