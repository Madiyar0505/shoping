'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, Search, Heart, Bell, ShoppingCart, Globe, Phone, Mail } from 'lucide-react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Bar */}
      <div className="bg-blue-600 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+77771234567" className="text-sm hover:text-blue-100">
                  +7 (777) 123-45-67
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:info@tovarplus.kz" className="text-sm hover:text-blue-100">
                  info@tovarplus.kz
                </a>
              </div>
            </div>
            <button className="flex items-center gap-2 hover:text-blue-100">
              <Globe size={16} />
              <span className="text-sm">Қазақша</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.png"
                alt="TovarPlus"
                width={40}
                height={40}
                className="w-10 h-10"
              />
              <span className="text-xl font-bold">TovarPlus</span>
            </Link>

            {/* Search */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Тауар іздеу..."
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600">
                  <Search size={20} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button className="hidden md:flex items-center gap-1 hover:text-blue-600">
                <Heart size={24} />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  0
                </span>
              </button>
              <button className="hidden md:flex items-center gap-1 hover:text-blue-600">
                <Bell size={24} />
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  3
                </span>
              </button>
              <button className="hidden md:flex items-center gap-1 hover:text-blue-600">
                <ShoppingCart size={24} />
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  0
                </span>
              </button>
              <button 
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <Menu size={24} />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8 h-12">
            <Link href="/categories" className="hover:text-blue-600">
              Категории
            </Link>
            <Link href="/products" className="hover:text-blue-600">
              Товары
            </Link>
            <Link href="/about" className="hover:text-blue-600">
              О нас
            </Link>
            <Link href="/contacts" className="hover:text-blue-600">
              Контакты
            </Link>
          </nav>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Тауар іздеу..."
                  className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600">
                  <Search size={20} />
                </button>
              </div>
              <Link 
                href="/categories" 
                className="px-4 py-2 hover:bg-gray-50 rounded-lg"
              >
                Категории
              </Link>
              <Link 
                href="/products" 
                className="px-4 py-2 hover:bg-gray-50 rounded-lg"
              >
                Товары
              </Link>
              <Link 
                href="/about" 
                className="px-4 py-2 hover:bg-gray-50 rounded-lg"
              >
                О нас
              </Link>
              <Link 
                href="/contacts" 
                className="px-4 py-2 hover:bg-gray-50 rounded-lg"
              >
                Контакты
              </Link>
              <div className="flex gap-4 px-4 py-2">
                <button className="flex items-center gap-1">
                  <Heart size={24} />
                  <span>0</span>
                </button>
                <button className="flex items-center gap-1">
                  <Bell size={24} />
                  <span>3</span>
                </button>
                <button className="flex items-center gap-1">
                  <ShoppingCart size={24} />
                  <span>0</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
} 