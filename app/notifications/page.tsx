'use client';

import { useEffect, useState } from 'react';
import { Bell, Check, Trash2, CheckCheck } from 'lucide-react';
import NotificationsManager, { Notification } from '../lib/notifications';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const notificationsManager = NotificationsManager.getInstance();

  useEffect(() => {
    setNotifications(notificationsManager.getNotifications());
  }, []);

  const handleMarkAsRead = (id: string) => {
    notificationsManager.markAsRead(id);
    setNotifications(notificationsManager.getNotifications());
  };

  const handleMarkAllAsRead = () => {
    notificationsManager.markAllAsRead();
    setNotifications(notificationsManager.getNotifications());
  };

  const handleDelete = (id: string) => {
    notificationsManager.deleteNotification(id);
    setNotifications(notificationsManager.getNotifications());
  };

  const handleClearAll = () => {
    notificationsManager.clearAll();
    setNotifications([]);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Уведомления</h1>
        <div className="flex gap-4">
          <button
            onClick={handleMarkAllAsRead}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            <CheckCheck className="h-4 w-4" />
            Отметить все как прочитанные
          </button>
          <button
            onClick={handleClearAll}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4" />
            Очистить все
          </button>
        </div>
      </div>

      {notifications.length > 0 ? (
        <div className="space-y-4">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              className={`bg-white rounded-lg shadow-sm border p-4
                ${notification.read ? 'border-gray-200' : 'border-blue-200 bg-blue-50'}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className={`mt-1 p-2 rounded-full
                    ${notification.type === 'success' ? 'bg-green-100 text-green-600' :
                      notification.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                      notification.type === 'error' ? 'bg-red-100 text-red-600' :
                      'bg-blue-100 text-blue-600'}`}
                  >
                    <Bell className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {notification.title}
                    </h3>
                    <p className="text-gray-600 mt-1">
                      {notification.message}
                    </p>
                    <p className="text-sm text-gray-500 mt-2">
                      {formatDate(notification.createdAt)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {!notification.read && (
                    <button
                      onClick={() => handleMarkAsRead(notification.id)}
                      className="p-2 text-blue-600 hover:text-blue-700 transition-colors"
                      title="Отметить как прочитанное"
                    >
                      <Check className="h-5 w-5" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(notification.id)}
                    className="p-2 text-red-600 hover:text-red-700 transition-colors"
                    title="Удалить"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">У вас нет уведомлений</p>
        </div>
      )}
    </div>
  );
} 