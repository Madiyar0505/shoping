'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Heart, ShoppingCart, ChevronRight } from 'lucide-react';
import { Product, Category } from './types';
import { getProducts, getCategories } from '@/lib/api';
import ProductCard from './components/ProductCard';
import { ProductGrid } from './components/ProductGrid';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          getProducts(),
          getCategories()
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (err) {
        setError('Деректерді жүктеу кезінде қате шықты');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const newArrivals = products.slice(0, 8); // Last 8 products
  const bestSellers = products
    .sort((a, b) => (b.rating?.count || 0) - (a.rating?.count || 0))
    .slice(0, 8);
  const onSale = products.slice(0, 8); // You can add a 'discount' field later

  if (loading) return <div className="text-center p-8">Жүктелуде...</div>;
  if (error) return <div className="text-center text-red-500 p-8">{error}</div>;

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-5xl font-bold mb-6">
              TovarPlus.kz - сапалы техника мен гаджеттер
            </h1>
            <p className="text-xl mb-8">
              Біз тек сапалы және сенімді өнімдерді ұсынамыз. 
              Жеткізу - Қазақстан бойынша тегін!
            </p>
            <Link 
              href="/products" 
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-opacity-90 transition"
            >
              Барлық тауарлар
            </Link>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-50 to-transparent" />
      </section>

      {/* Categories Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Санаттар</h2>
          <Link 
            href="/categories" 
            className="text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            Барлығын көру
            <ChevronRight size={20} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {categories.map((category) => (
            <Link 
              key={category._id}
              href={`/categories/${category.slug}`}
              className="group relative bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition"
            >
              <div className="aspect-[4/3] relative">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <div className="text-3xl mb-2">{category.icon}</div>
                <h3 className="font-semibold text-lg mb-1 group-hover:text-blue-600">
                  {category.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {category.subcategories.length} санат
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Жаңа түскен тауарлар</h2>
          <Link 
            href="/products/new" 
            className="text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            Барлығын көру
            <ChevronRight size={20} />
          </Link>
        </div>
        <ProductGrid products={newArrivals} />
      </section>

      {/* Best Sellers */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Ең көп сатылатын тауарлар</h2>
          <Link 
            href="/products/best-sellers" 
            className="text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            Барлығын көру
            <ChevronRight size={20} />
          </Link>
        </div>
        <ProductGrid products={bestSellers} />
      </section>

      {/* On Sale */}
      <section className="container mx-auto px-4 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold">Акциядағы тауарлар</h2>
          <Link 
            href="/products/on-sale" 
            className="text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            Барлығын көру
            <ChevronRight size={20} />
          </Link>
        </div>
        <ProductGrid products={onSale} />
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Неліктен бізді таңдайды?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Тегін жеткізу</h3>
              <p className="text-gray-600">
                Қазақстан бойынша тапсырыстарды тегін жеткіземіз
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Star className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Сапа кепілдігі</h3>
              <p className="text-gray-600">
                Барлық тауарлар 100% түпнұсқа және сертификатталған
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Клиенттерге қамқорлық</h3>
              <p className="text-gray-600">
                24/7 қолдау көрсету қызметі
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-xl mb-2">Ыңғайлы төлем</h3>
              <p className="text-gray-600">
                Қолма-қол немесе картамен төлеу мүмкіндігі
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              Жаңалықтар мен акцияларға жазылыңыз
            </h2>
            <p className="text-gray-600 mb-8">
              Ең соңғы жаңалықтар мен арнайы ұсыныстарды алғашқылардың бірі болып біліңіз
            </p>
            <form className="flex gap-4">
              <input
                type="email"
                placeholder="Сіздің email"
                className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
              >
                Жазылу
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
