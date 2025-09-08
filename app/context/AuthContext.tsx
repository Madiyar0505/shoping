'use client';

import { createContext, useContext, ReactNode } from 'react';
import { useSession, SessionProvider } from 'next-auth/react';

interface AuthContextType {
  isAuthenticated: boolean;
  user: any;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  user: null,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <AuthContextWrapper>{children}</AuthContextWrapper>
    </SessionProvider>
  );
}

function AuthContextWrapper({ children }: { children: ReactNode }) {
  const { data: session } = useSession();

  const value = {
    isAuthenticated: !!session,
    user: session?.user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
} 