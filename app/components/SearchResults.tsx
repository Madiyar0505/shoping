'use client';

import Link from 'next/link';
import Image from 'next/image';

interface Product {
  _id: string;
  title: string;
  price: number;
  image: string;
  description: string;
}

interface SearchResultsProps {
  results: Product[] | undefined;
  onClose: () => void;
}

export default function SearchResults({ results = [], onClose }: SearchResultsProps) {
  if (!results || results.length === 0) {
    return null;
  }

  return (
    <div className="absolute top-full left-0 right-0 bg-white shadow-lg rounded-b-lg mt-1 z-50">
      <div className="max-h-96 overflow-y-auto">
        {results.map((product) => (
          <Link
            key={product._id}
            href={`/product/${product._id}`}
            className="block hover:bg-gray-50"
            onClick={onClose}
          >
            <div className="flex items-center p-4 border-b">
              <div className="relative w-16 h-16 flex-shrink-0">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-cover rounded"
                />
              </div>
              <div className="ml-4 flex-grow">
                <h3 className="font-medium text-gray-900">{product.title}</h3>
                <p className="text-sm text-gray-500 line-clamp-1">{product.description}</p>
                <p className="text-sm font-bold text-blue-600">
                  {product.price.toLocaleString()} ₸
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
} 