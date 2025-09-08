'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Heart, Share2, ShoppingCart } from 'lucide-react';
import { useCart } from '@/app/context/CartContext';
import { useFavorites } from '@/app/context/FavoritesContext';
import { toast } from 'react-hot-toast';

interface ColorOption {
  name: string;
  class: string;
}

const COLOR_OPTIONS: ColorOption[] = [
  { name: 'Черный', class: 'bg-black' },
  { name: 'Серебристый', class: 'bg-gray-200' },
  { name: 'Золотой', class: 'bg-yellow-400' },
  { name: 'Синий', class: 'bg-blue-600' },
];

interface ProductPageProps {
  params: {
    id: string;
  };
}

interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating?: number;
}

export default function ProductPage({ params }: ProductPageProps) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState<string>(COLOR_OPTIONS[0].name);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const isProductFavorite = product ? isFavorite(product._id) : false;

  const handleAddToCart = () => {
    if (product) {
      addToCart({
        _id: product._id,
        title: product.title,
        price: product.price,
        image: product.image
      });
      toast.success('Товар добавлен в корзину');
    }
  };

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const handleFavoriteClick = () => {
    if (product) {
      if (isProductFavorite) {
        removeFromFavorites(product._id);
        toast.success('Удалено из избранного');
      } else {
        addToFavorites(product._id);
        toast.success('Добавлено в избранное');
      }
    }
  };

  const handleShare = () => {
    if (navigator.share && product) {
      navigator.share({
        title: product.title,
        text: product.description,
        url: window.location.href,
      });
    }
  };

  // Загрузка данных о продукте
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(`/api/products/${params.id}`);
        if (!response.ok) throw new Error('Failed to fetch product');
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error('Error fetching product:', error);
        toast.error('Ошибка при загрузке товара');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Товар не найден</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Навигация */}
      <button
        onClick={() => router.back()}
        className="text-gray-600 hover:text-blue-600 mb-6 flex items-center gap-2"
      >
        ← Назад к товарам
      </button>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Изображение товара */}
        <div className="relative h-96 md:h-[600px] bg-white rounded-2xl overflow-hidden">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-contain"
            />
          ) : (
            <div className="absolute inset-0 bg-gray-100 flex items-center justify-center">
              <span className="text-gray-400">Изображение товара</span>
            </div>
          )}
        </div>

        {/* Информация о товаре */}
        <div>
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {product.title}
            </h1>
            <div className="flex items-center gap-4">
              <span className="text-2xl font-bold text-blue-600">
                ₸ {product.price.toLocaleString()}
              </span>
              <span className="text-sm text-green-600 bg-green-50 px-2 py-1 rounded-full">
                В наличии
              </span>
            </div>
          </div>

          <div className="prose prose-sm mb-6">
            <h2 className="text-lg font-semibold mb-2">Описание</h2>
            <p className="text-gray-600">{product.description}</p>
          </div>

          {/* Цвет */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">Цвет</h2>
            <div className="flex gap-3">
              {COLOR_OPTIONS.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`w-8 h-8 rounded-full ${color.class} 
                    ${selectedColor === color.name ? 'ring-2 ring-offset-2 ring-blue-600' : ''}
                  `}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Количество */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">Количество</h2>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg"
              >
                -
              </button>
              <span className="w-12 text-center">{quantity}</span>
              <button
                onClick={() => handleQuantityChange(1)}
                className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-lg"
              >
                +
              </button>
            </div>
          </div>

          {/* Характеристики */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-3">Характеристики</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-gray-600">Экран</span>
                <p className="font-medium">6.1" OLED</p>
              </div>
              <div>
                <span className="text-gray-600">Процессор</span>
                <p className="font-medium">A15 Bionic</p>
              </div>
              <div>
                <span className="text-gray-600">Память</span>
                <p className="font-medium">128GB</p>
              </div>
              {product.rating !== undefined && (
                <div>
                  <span className="text-gray-600">Рейтинг</span>
                  <p className="font-medium">{product.rating.toFixed(1)} из 5</p>
                </div>
              )}
            </div>
          </div>

          {/* Кнопки действий */}
          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              В корзину
            </button>
            <button
              onClick={handleFavoriteClick}
              className={`p-3 rounded-lg border ${
                isProductFavorite
                  ? 'bg-red-500 text-white border-red-500'
                  : 'border-gray-300 text-gray-600 hover:border-red-500 hover:text-red-500'
              } transition-colors`}
            >
              <Heart className={`w-6 h-6 ${isProductFavorite ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={handleShare}
              className="p-3 rounded-lg border border-gray-300 text-gray-600 hover:border-gray-400"
            >
              <Share2 className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 