import { useState, useEffect } from 'react';
import { User } from '../types';
import { getUser, saveAuth, clearAuth } from '../services/auth';
import api from '../services/api';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = getUser();
    setUser(storedUser);
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const response = await api.login(email, password);
    saveAuth(response.token, response.user);
    setUser(response.user);
    return response;
  };

  const register = async (email: string, password: string, firstName?: string, lastName?: string) => {
    const response = await api.register(email, password, firstName, lastName);
    saveAuth(response.token, response.user);
    setUser(response.user);
    return response;
  };

  const logout = () => {
    clearAuth();
    setUser(null);
  };

  return {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  };
};
