'use client';

import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal } from 'lucide-react';

// Временные данные для демонстрации
const DEMO_PRODUCTS = [
  {
    _id: '1',
    title: 'Смартфон iPhone 13',
    price: 399990,
    description: 'Новейший iPhone с потрясающей камерой и производительностью',
    category: 'Электроника',
    subcategory: 'Смартфоны',
    image: '/images/products/smartphones/iphone-15-pro-max.jpg',
    brand: 'Apple'
  },
  {
    _id: '2',
    title: 'Наушники AirPods Pro',
    price: 119990,
    description: 'Беспроводные наушники с шумоподавлением',
    category: 'Электроника',
    subcategory: 'Аксессуары',
    image: '/images/products/laptops/laptops1.jpg',
    brand: 'Apple'
  },
  {
    _id: '3',
    title: 'Кроссовки Nike Air Max',
    price: 49990,
    description: 'Стильные и удобные кроссовки для повседневной носки',
    category: 'Одежда',
    subcategory: 'Обувь',
    image: '/images/products/laptops/1742062970701-MacBook Pro 16 M3 Max.jpg',
    brand: 'Nike'
  },
  {
    _id: '4',
    title: 'Умные часы Samsung Galaxy Watch',
    price: 89990,
    description: 'Смарт-часы с множеством функций для спорта и здоровья',
    category: 'Аксессуары',
    subcategory: 'Смарт-часы',
    image: '/images/products/laptops/1742062970701-MacBook Pro 16 M3 Max.jpg',
    brand: 'Samsung'
  },
  {
    _id: '5',
    title: 'Ноутбук MacBook Pro',
    price: 899990,
    description: 'Мощный ноутбук для профессиональной работы',
    category: 'Электроника',
    subcategory: 'Ноутбуки',
    image: '/images/products/laptops/laptops1.jpg',
    brand: 'Apple'
  },
  {
    _id: '6',
    title: 'Фотокамера Sony A7 III',
    price: 799990,
    description: 'Профессиональная беззеркальная камера',
    category: 'Электроника',
    subcategory: 'Фотокамеры',
    image: '/images/products/smartphones/iphone-15-pro-max.jpg',
    brand: 'Sony'
  }
];

const CATEGORIES = ['Все', 'Электроника', 'Одежда', 'Аксессуары', 'Дом и сад'];
const SORT_OPTIONS = [
  { value: 'popular', label: 'По популярности' },
  { value: 'price_asc', label: 'Сначала дешевые' },
  { value: 'price_desc', label: 'Сначала дорогие' },
  { value: 'new', label: 'Новинки' }
];

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('Все');
  const [sortBy, setSortBy] = useState('popular');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Фильтрация товаров
  const filteredProducts = DEMO_PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'Все' || product.category === selectedCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Сортировка товаров
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price_asc':
        return a.price - b.price;
      case 'price_desc':
        return b.price - a.price;
      case 'new':
        return Number(b._id) - Number(a._id);
      default:
        return 0;
    }
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col gap-6">
        {/* Заголовок и поиск */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h1 className="text-3xl font-bold text-gray-900">Все товары</h1>
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Поиск товаров..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pl-10 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500"
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
        </div>

        {/* Фильтры и сортировка */}
        <div className="flex flex-col md:flex-row gap-4">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 px-4 py-2 border rounded-lg"
          >
            <SlidersHorizontal className="h-5 w-5" />
            Фильтры
          </button>

          <div className={`${showFilters ? 'block' : 'hidden md:block'} space-y-4 md:space-y-0 md:flex md:gap-4`}>
            {/* Категории */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full md:w-48 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500"
            >
              {CATEGORIES.map(category => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            {/* Сортировка */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full md:w-48 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500"
            >
              {SORT_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Список товаров */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {sortedProducts.map(product => (
            <ProductCard
              key={product._id}
              {...product}
            />
          ))}
        </div>

        {/* Сообщение, если товары не найдены */}
        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">
              По вашему запросу ничего не найдено. Попробуйте изменить параметры поиска.
            </p>
          </div>
        )}
      </div>
    </div>
  );
} 