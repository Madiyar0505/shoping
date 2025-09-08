'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Star } from 'lucide-react';
import { Product } from '@/app/types';

const DEFAULT_IMAGE = 'https://placehold.co/400x400?text=No+Image';

function getValidImageUrl(src?: string): string {
  if (!src) return DEFAULT_IMAGE;
  if (src.startsWith('http://') || src.startsWith('https://')) return src;
  return src.startsWith('/') ? src : `/${src}`;
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('kk-KZ', {
    style: 'currency',
    currency: 'KZT',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
}

export default function ProductCard(product: Product) {
  const {
    _id,
    title,
    description,
    price,
    image,
    brand,
    rating
  } = product;

  return (
    <div className="group bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
      <Link href={_id ? `/products/${_id}` : '#'} className="block">
        <div className="relative h-48 mb-4">
          <Image
            src={getValidImageUrl(image)}
            alt={title}
            fill
            className="object-cover rounded-t-lg group-hover:scale-105 transition-transform duration-300"
          />
          <button
            className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-sm hover:shadow-md transition-shadow"
            onClick={(e) => {
              e.preventDefault();
              // Добавить в избранное
            }}
          >
            <Heart className="w-5 h-5 text-gray-600 hover:text-red-500 transition-colors" />
          </button>
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">{brand}</span>
            {rating && (
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="ml-1 text-sm text-gray-600">{rating.rate}</span>
              </div>
            )}
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
            {title}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-blue-600">
              {formatPrice(price)}
            </span>
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                // Добавить в корзину
              }}
            >
              Себетке
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
} 