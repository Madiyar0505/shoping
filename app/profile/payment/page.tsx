'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { CreditCard, Plus } from 'lucide-react';

export default function PaymentMethodsPage() {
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

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Способы оплаты</h1>

      <div className="max-w-2xl">
        {/* Добавить новую карту */}
        <button className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-500 hover:text-blue-500 transition-colors mb-4">
          <div className="flex items-center justify-center space-x-2">
            <Plus className="h-5 w-5" />
            <span>Добавить новую карту</span>
          </div>
        </button>

        {/* Информация о безопасности */}
        <div className="bg-gray-50 rounded-lg p-4 mt-6">
          <div className="flex items-start space-x-3">
            <CreditCard className="h-5 w-5 text-gray-400 mt-0.5" />
            <div>
              <h3 className="font-medium text-gray-900">Безопасность платежей</h3>
              <p className="text-sm text-gray-500 mt-1">
                Мы используем современные методы шифрования для защиты ваших платежных данных.
                Ваши данные карты никогда не сохраняются на наших серверах.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 