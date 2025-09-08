'use client';

import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { UserCircle } from 'lucide-react';

export default function AuthButtons() {
  const { data: session } = useSession();

  if (session) {
    return (
      <div className="flex items-center gap-4">
        <Link href="/profile" className="flex items-center gap-2 text-gray-700 hover:text-gray-900">
          <UserCircle className="w-6 h-6" />
          <span>{session.user?.name}</span>
        </Link>
        <button
          onClick={() => signOut()}
          className="text-sm text-gray-700 hover:text-gray-900"
        >
          Выйти
        </button>
      </div>
    );
  }

  return (
    <Link
      href="/auth/signin"
      className="text-sm text-gray-700 hover:text-gray-900"
    >
      Войти
    </Link>
  );
} 