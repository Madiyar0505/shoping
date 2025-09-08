'use client';

import { signIn, signOut, useSession } from 'next-auth/react';
import Link from 'next/link';
import { UserCircle } from 'lucide-react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AuthButton() {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === 'loading') {
    return (
      <div className="h-10 w-10 animate-pulse rounded-full bg-gray-200" />
    );
  }

  if (session && session.user) {
    return (
      <div className="flex items-center gap-4">
        <Link 
          href="/profile" 
          className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
        >
          {session.user.image ? (
            <img 
              src={session.user.image} 
              alt={session.user.name || 'Profile'} 
              className="h-8 w-8 rounded-full"
              referrerPolicy="no-referrer"
            />
          ) : (
            <UserCircle className="h-8 w-8" />
          )}
          <span className="hidden md:inline">{session.user.name}</span>
        </Link>
        <button
          onClick={() => signOut({ callbackUrl: '/' })}
          className="text-sm text-gray-700 hover:text-gray-900"
        >
          Выйти
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => signIn('google', { callbackUrl: '/profile' })}
      className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
    >
      Войти
    </button>
  );
} 