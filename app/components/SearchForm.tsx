'use client';

import { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import SearchResults from './SearchResults';
import { useDebounce } from '@/app/hooks/useDebounce';

interface Product {
  _id: string;
  title: string;
  price: number;
  image: string;
  description: string;
}

export default function SearchForm() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const searchProducts = async () => {
      console.log('Search triggered with query:', query);
      console.log('Debounced query:', debouncedQuery);
      
      if (debouncedQuery.length < 2) {
        console.log('Query too short, clearing results');
        setResults([]);
        return;
      }

      setIsLoading(true);
      try {
        const searchUrl = `/api/search?q=${encodeURIComponent(debouncedQuery)}`;
        console.log('Sending request to:', searchUrl);
        
        const response = await fetch(searchUrl);
        console.log('Response status:', response.status);
        
        if (!response.ok) {
          throw new Error(`Search failed with status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Search response data:', data);
        
        if (data.error) {
          console.error('Search API returned error:', data.error);
          setResults([]);
        } else {
          const products = data.products || [];
          console.log('Setting results:', products);
          setResults(products);
          setShowResults(true);
        }
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    searchProducts();
  }, [debouncedQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
      setShowResults(false);
    }
  };

  return (
    <div className="relative flex-1 max-w-2xl mx-4" ref={searchRef}>
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            console.log('Input changed:', e.target.value);
            setQuery(e.target.value);
          }}
          placeholder="Поиск товаров..."
          className="w-full px-4 py-2 pl-10 pr-4 text-gray-900 placeholder-gray-500 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          onFocus={() => {
            console.log('Input focused, query length:', query.length);
            if (query.length >= 2) {
              setShowResults(true);
            }
          }}
        />
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        {isLoading && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        )}
      </form>

      {showResults && (
        <SearchResults
          results={results}
          onClose={() => setShowResults(false)}
        />
      )}
    </div>
  );
} 