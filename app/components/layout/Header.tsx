'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, Search, Heart, Bell, ShoppingCart, Globe, Phone, Mail, User, LogOut } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';

const navigation = [
  { name: 'Категориялар', href: '/categories' },
  { name: 'Тауарлар', href: '/products' },
  { name: 'Біз туралы', href: '/about' },
  { name: 'Байланыс', href: '/contacts' }
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const pathname = usePathname();
  const { data: session, status } = useSession();

  // Check if current path is admin route
  const isAdminRoute = pathname.startsWith('/admin');
  
  // If it's admin route, don't show the shop header
  if (isAdminRoute) return null;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      {/* Top Bar */}
      <div className="bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-10">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <a href="tel:+77771234567" className="text-sm hover:text-blue-100">
                  +7 (777) 123-45-67
                </a>
              </div>
              <div className="hidden sm:flex items-center gap-2">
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
      <div className="border-b bg-white">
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
              <Link 
                href="/wishlist" 
                className="hidden md:flex items-center gap-1 hover:text-blue-600 relative"
              >
                <Heart size={24} />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  0
                </span>
              </Link>
              <Link 
                href="/notifications" 
                className="hidden md:flex items-center gap-1 hover:text-blue-600 relative"
              >
                <Bell size={24} />
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  3
                </span>
              </Link>
              <Link 
                href="/cart" 
                className="hidden md:flex items-center gap-1 hover:text-blue-600 relative"
                title="Себет"
              >
                <ShoppingCart size={24} />
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                  0
                </span>
              </Link>

              {/* User Menu */}
              {status === 'loading' ? (
                <div className="w-8 h-8 rounded-full bg-gray-200 animate-pulse" />
              ) : session?.user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 hover:text-blue-600"
                  >
                    {session.user.image ? (
                      <Image
                        src={session.user.image}
                        alt={session.user.name || ''}
                        width={32}
                        height={32}
                        className="w-8 h-8 rounded-full"
                      />
                    ) : (
                      <User size={24} />
                    )}
                    <span className="hidden md:block text-sm font-medium">
                      {session.user.name}
                    </span>
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
                      <div className="py-1">
                        <Link
                          href="/profile"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Профиль
                        </Link>
                        <Link
                          href="/orders"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Тапсырыстар
                        </Link>
                        <button
                          onClick={() => signOut()}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          <div className="flex items-center gap-2">
                            <LogOut size={16} />
                            <span>Шығу</span>
                          </div>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/login"
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
                >
                  <User size={24} />
                  <span className="hidden md:block">Кіру</span>
                </Link>
              )}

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
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`hover:text-blue-600 ${
                  pathname === item.href ? 'text-blue-600 font-medium' : ''
                }`}
              >
                {item.name}
              </Link>
            ))}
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
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 hover:bg-gray-50 rounded-lg ${
                    pathname === item.href ? 'text-blue-600 font-medium' : ''
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex gap-4 px-4 py-2">
                <Link href="/wishlist" className="flex items-center gap-1">
                  <Heart size={24} />
                  <span>0</span>
                </Link>
                <Link href="/notifications" className="flex items-center gap-1">
                  <Bell size={24} />
                  <span>3</span>
                </Link>
                <Link href="/cart" className="flex items-center gap-1">
                  <ShoppingCart size={24} />
                  <span>0</span>
                </Link>
              </div>
              {!session?.user && (
                <Link
                  href="/login"
                  className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg flex items-center gap-2"
                >
                  <User size={24} />
                  <span>Кіру</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
} 