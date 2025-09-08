'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Package, CreditCard, Heart, Settings, LogOut } from 'lucide-react';

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const menuItems = [
    { icon: <Package className="w-5 h-5" />, title: 'Мои заказы', href: '/profile/orders' },
    { icon: <CreditCard className="w-5 h-5" />, title: 'Способы оплаты', href: '/profile/payment' },
    { icon: <Heart className="w-5 h-5" />, title: 'Избранное', href: '/profile/wishlist' },
    { icon: <Settings className="w-5 h-5" />, title: 'Настройки', href: '/profile/settings' },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          {/* Профиль пользователя */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
                {session.user?.image ? (
                  <img
                    src={session.user.image}
                    alt={session.user.name || 'Profile'}
                    className="w-20 h-20 rounded-full"
                  />
                ) : (
                  <span className="text-2xl font-bold text-blue-600">
                    {session.user?.name?.[0]?.toUpperCase()}
                  </span>
                )}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{session.user?.name}</h1>
                <p className="text-gray-600">{session.user?.email}</p>
              </div>
            </div>
          </div>

          {/* Меню профиля */}
          <div className="p-6">
            <nav>
              <ul className="space-y-2">
                {menuItems.map((item) => (
                  <li key={item.title}>
                    <a
                      href={item.href}
                      className="flex items-center gap-3 p-3 rounded-lg text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                    >
                      {item.icon}
                      <span>{item.title}</span>
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    onClick={() => router.push('/api/auth/signout')}
                    className="w-full flex items-center gap-3 p-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Выйти</span>
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
} 