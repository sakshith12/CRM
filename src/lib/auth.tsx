'use client';

import type { ReactNode } from 'react';
import React, { createContext, useContext, useEffect } from 'react';
import { upsertGoogleUser } from './data';
import { useSession, signIn, signOut } from 'next-auth/react';


interface User {
  id?: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession();
  console.log('AuthProvider session:', session, 'status:', status);
  const loading = status === 'loading';
  const user = session?.user ?? null;

  const login = () => signIn('google', { callbackUrl: '/campaigns' });
  const logout = () => signOut();

  useEffect(() => {
    if (user && user.email) {
      upsertGoogleUser(user);
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
