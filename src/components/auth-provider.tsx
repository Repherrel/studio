'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { AuthContext } from '@/hooks/use-auth';
import { mockUsers } from '@/lib/auth';
import type { User } from '@/types';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedUserId = localStorage.getItem('repherrel-user-id');
      if (storedUserId) {
        const foundUser = mockUsers.find(u => u.id === parseInt(storedUserId));
        setUser(foundUser || null);
      }
    } catch (error) {
        console.log("Not running in a browser environment.");
    }
    setIsLoaded(true);
  }, []);

  const login = useCallback((userId: number) => {
    const userToLogin = mockUsers.find(u => u.id === userId);
    if (userToLogin) {
      localStorage.setItem('repherrel-user-id', String(userToLogin.id));
      setUser(userToLogin);
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('repherrel-user-id');
    setUser(null);
  }, []);

  const value = { user, login, logout, isLoaded };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
