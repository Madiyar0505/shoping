'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { toast } from 'react-hot-toast';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getCartTotal } = useCart();

  const handleUpdateQuantity = (productId: string, currentQuantity: number, delta: number) => {
    const newQuantity = currentQuantity + delta;
    if (newQuantity >= 1) {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleRemoveFromCart = (productId: string) => {
    removeFromCart(productId);
    toast.success('Тауар себеттен алынды');
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-2xl font-bold text-gray-900 mb-8">Себет</h1>
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">Сіздің себетіңіз бос</p>
          <Link
            href="/"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Сатып алуға өту
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Себет</h1>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {items.map((item) => (
            <div
              key={item._id}
              className="flex gap-4 bg-white p-4 rounded-lg shadow-sm mb-4"
            >
              <div className="relative w-24 h-24 flex-shrink-0">
                <Image
                  src={item.image || 'https://placehold.co/400x400?text=Product'}
                  alt={item.title}
                  fill
                  className="object-cover rounded-md"
                />
              </div>
              
              <div className="flex-grow">
                <div className="flex justify-between mb-2">
                  <Link
                    href={`/products/${item._id}`}
                    className="text-lg font-semibold text-gray-900 hover:text-blue-600"
                  >
                    {item.title}
                  </Link>
                  <button
                    onClick={() => handleRemoveFromCart(item._id)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleUpdateQuantity(item._id, item.quantity, -1)}
                      className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:border-gray-400"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center">{item.quantity}</span>
                    <button
                      onClick={() => handleUpdateQuantity(item._id, item.quantity, 1)}
                      className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg hover:border-gray-400"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="text-lg font-bold text-gray-900">
                    ₸ {(item.price * item.quantity).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm h-fit">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Барлығы</h2>
          <div className="space-y-2 mb-4">
            <div className="flex justify-between">
              <span className="text-gray-600">Тауарлар ({items.length})</span>
              <span className="font-medium">₸ {getCartTotal().toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Жеткізу</span>
              <span className="text-green-600">Тегін</span>
            </div>
          </div>
          <div className="border-t pt-4">
            <div className="flex justify-between mb-6">
              <span className="text-lg font-semibold">Төлем сомасы</span>
              <span className="text-lg font-bold text-blue-600">
                ₸ {getCartTotal().toLocaleString()}
              </span>
            </div>
            <button
              onClick={() => toast.success('Тапсырыс рәсімделді!')}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Тапсырыс беру
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 