'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Smartphone, Laptop, Headphones, Home, Shirt, Watch, Camera, Gift } from 'lucide-react';

interface Subcategory {
  name: string;
  href: string;
}

interface Category {
  name: string;
  icon: React.ReactNode;
  href: string;
  subcategories?: Subcategory[];
}

const CATEGORIES: Category[] = [
  {
    name: 'Смартфоны',
    icon: <Smartphone className="h-5 w-5" />,
    href: '/categories/смартфоны',
    subcategories: [
      { name: 'Apple', href: '/categories/смартфоны?brand=Apple' },
      { name: 'Samsung', href: '/categories/смартфоны?brand=Samsung' },
      { name: 'Xiaomi', href: '/categories/смартфоны?brand=Xiaomi' },
      { name: 'Google', href: '/categories/смартфоны?brand=Google' }
    ]
  },
  {
    name: 'Ноутбуки',
    icon: <Laptop className="h-5 w-5" />,
    href: '/categories/ноутбуки',
    subcategories: [
      { name: 'MacBook', href: '/categories/ноутбуки?brand=Apple' },
      { name: 'ThinkPad', href: '/categories/ноутбуки?brand=Lenovo' },
      { name: 'Dell XPS', href: '/categories/ноутбуки?brand=Dell' },
      { name: 'Gaming', href: '/categories/ноутбуки?brand=Gaming' }
    ]
  },
  {
    name: 'Аудио',
    icon: <Headphones className="h-5 w-5" />,
    href: '/categories/аудио',
    subcategories: [
      { name: 'Наушники', href: '/categories/аудио?subcategory=Наушники' },
      { name: 'Колонки', href: '/categories/аудио?subcategory=Колонки' },
      { name: 'Микрофоны', href: '/categories/аудио?subcategory=Микрофоны' }
    ]
  },
  {
    name: 'Умный дом',
    icon: <Home className="h-5 w-5" />,
    href: '/categories/умный%20дом',
    subcategories: [
      { name: 'Освещение', href: '/categories/умный%20дом?subcategory=Освещение' },
      { name: 'Безопасность', href: '/categories/умный%20дом?subcategory=Безопасность' },
      { name: 'Климат', href: '/categories/умный%20дом?subcategory=Климат' }
    ]
  },
  {
    name: 'Одежда',
    icon: <Shirt className="h-5 w-5" />,
    href: '/categories/одежда',
    subcategories: [
      { name: 'Мужская', href: '/categories/одежда?subcategory=Мужская' },
      { name: 'Женская', href: '/categories/одежда?subcategory=Женская' },
      { name: 'Детская', href: '/categories/одежда?subcategory=Детская' }
    ]
  },
  {
    name: 'Аксессуары',
    icon: <Watch className="h-5 w-5" />,
    href: '/categories/аксессуары',
    subcategories: [
      { name: 'Часы', href: '/categories/аксессуары?subcategory=Часы' },
      { name: 'Чехлы', href: '/categories/аксессуары?subcategory=Чехлы' },
      { name: 'Зарядки', href: '/categories/аксессуары?subcategory=Зарядки' }
    ]
  },
  {
    name: 'Фото и видео',
    icon: <Camera className="h-5 w-5" />,
    href: '/categories/фото-и-видео',
    subcategories: [
      { name: 'Камеры', href: '/categories/фото-и-видео?subcategory=Камеры' },
      { name: 'Объективы', href: '/categories/фото-и-видео?subcategory=Объективы' },
      { name: 'Стабилизаторы', href: '/categories/фото-и-видео?subcategory=Стабилизаторы' }
    ]
  },
  {
    name: 'Подарки',
    icon: <Gift className="h-5 w-5" />,
    href: '/categories/подарки',
    subcategories: [
      { name: 'Для него', href: '/categories/подарки?subcategory=Для него' },
      { name: 'Для неё', href: '/categories/подарки?subcategory=Для неё' },
      { name: 'Для дома', href: '/categories/подарки?subcategory=Для дома' }
    ]
  }
];

export default function CategoryNav() {
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleCategoryClick = (categoryName: string) => {
    if (window.innerWidth < 1024) {
      if (openCategory === categoryName) {
        setOpenCategory(null);
      } else {
        setOpenCategory(categoryName);
      }
    }
  };

  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto">
        {/* Мобильная кнопка меню */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b">
          <Link href="/" className="text-xl font-semibold text-blue-600">
            TovarPlus.kz
          </Link>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <svg className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Основное меню */}
        <div className={`
          lg:block
          ${isMobileMenuOpen ? 'block' : 'hidden'}
        `}>
          <ul className="flex flex-col lg:flex-row lg:items-center gap-1 p-2">
            {CATEGORIES.map((category) => (
              <li 
                key={category.name}
                className="relative group"
                onMouseEnter={() => window.innerWidth >= 1024 && setOpenCategory(category.name)}
                onMouseLeave={() => window.innerWidth >= 1024 && setOpenCategory(null)}
              >
                <button 
                  onClick={() => handleCategoryClick(category.name)}
                  className="flex items-center w-full gap-3 p-3 rounded-xl
                    text-gray-700 hover:text-blue-600
                    hover:bg-blue-50/80 transition-all
                    group relative"
                >
                  <span className="p-2 rounded-xl bg-blue-50 text-blue-600
                    group-hover:bg-blue-100 transition-colors">
                    {category.icon}
                  </span>
                  <span className="font-medium text-sm">
                    {category.name}
                  </span>
                  {category.subcategories && (
                    <ChevronDown
                      className={`h-4 w-4 ml-auto text-gray-400
                        transition-transform duration-200
                        group-hover:text-blue-600
                        ${openCategory === category.name ? 'rotate-180' : ''}
                      `}
                    />
                  )}
                </button>

                {category.subcategories && (
                  <div 
                    className={`
                      lg:absolute lg:top-[calc(100%-0.5rem)] lg:left-0
                      w-full lg:w-52
                      bg-white
                      rounded-xl
                      shadow-lg shadow-gray-200/80
                      border border-gray-100
                      overflow-hidden
                      z-50
                      transition-all duration-200 ease-out
                      transform lg:translate-y-2
                      opacity-0 invisible
                      ${openCategory === category.name ? '!opacity-100 !visible lg:translate-y-0' : ''}
                      group-hover:opacity-100 group-hover:visible group-hover:lg:translate-y-0
                    `}
                  >
                    <ul className="py-2">
                      {category.subcategories.map((subcategory) => (
                        <li key={subcategory.name}>
                          <Link
                            href={subcategory.href}
                            className="flex items-center px-4 py-2 text-sm text-gray-600
                              hover:text-blue-600 hover:bg-blue-50/60
                              transition-colors relative group/item"
                            onClick={() => {
                              setOpenCategory(null);
                              setIsMobileMenuOpen(false);
                            }}
                          >
                            <span className="relative z-10">{subcategory.name}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
} 