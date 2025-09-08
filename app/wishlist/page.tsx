'use client';

import { useEffect, useState } from 'react';
import FavoritesManager from '../lib/favorites';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

// Базовый интерфейс для данных из FavoritesManager
interface BaseFavoriteProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  image?: string;
  category?: string;
  brand?: string;
  rating?: number;
  reviews?: number;
}

export default function WishlistPage() {
  const [favorites, setFavorites] = useState<Product[]>([]);

  useEffect(() => {
    const favoritesManager = FavoritesManager.getInstance();
    const rawFavorites = favoritesManager.getFavorites() as BaseFavoriteProduct[];
    
    const favProducts: Product[] = rawFavorites.map(product => ({
      _id: product.id.toString(),
      title: product.title,
      price: product.price,
      description: product.description,
      image: product.image || 'https://placehold.co/600x400?text=No+Image',
      category: product.category || 'Uncategorized',
      brand: product.brand || 'Unknown'
    }));
    
    setFavorites(favProducts);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Избранное</h1>
      
      {favorites.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map((product) => (
            <ProductCard
              key={product._id}
              {...product}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">
            У вас пока нет избранных товаров
          </p>
          <p className="text-gray-600">
            Добавляйте товары в избранное, нажимая на значок сердечка
          </p>
        </div>
      )}
    </div>
  );
} 