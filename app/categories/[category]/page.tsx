'use client';

import { useState, useEffect } from 'react';
import { ProductGrid } from '@/app/components/ProductGrid';
import { Product } from '@/app/types';
import { useParams, useSearchParams } from 'next/navigation';

const categoryNames: { [key: string]: string } = {
  'smartphones': 'Смартфоны',
  'laptops': 'Ноутбуки',
  'audio': 'Аудио',
  'smart-home': 'Умный дом',
  'clothing': 'Одежда',
  'accessories': 'Аксессуары',
  'photo-video': 'Фото и видео',
  'gifts': 'Подарки'
};

export default function CategoryPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const category = decodeURIComponent(params.category as string);
  const brand = searchParams.get('brand');

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const url = new URL('/api/products', process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000');
        url.searchParams.set('category', category);
        if (brand) {
          url.searchParams.set('brand', brand);
        }

        const res = await fetch(url, {
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (!res.ok) {
          throw new Error('Failed to fetch products');
        }

        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, [category, brand]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">
        {categoryNames[category] || category}
        {brand && ` - ${brand}`}
      </h1>
      <ProductGrid products={products} />
    </div>
  );
} 
