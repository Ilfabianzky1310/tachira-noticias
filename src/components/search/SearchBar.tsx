'use client';

import { Search, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { categories } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || '');

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
    setActiveCategory(searchParams.get('category') || '');
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (activeCategory) params.set('category', activeCategory);
    router.push(`/search?${params.toString()}`);
  };

  const handleCategoryClick = (slug: string) => {
    const newCategory = activeCategory === slug ? '' : slug;
    setActiveCategory(newCategory);
    const params = new URLSearchParams();
    if (query) params.set('q', query);
    if (newCategory) params.set('category', newCategory);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="space-y-3">
      {/* Search Input */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex items-center gap-2 px-4 py-3 bg-surface border border-border-light rounded-2xl focus-within:border-brand-yellow focus-within:ring-2 focus-within:ring-brand-yellow/20 transition-all">
          <Search className="w-5 h-5 text-muted shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar noticias, temas o lugares…"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                router.push('/search');
              }}
              className="p-1 rounded-full hover:bg-surface-hover transition-colors"
            >
              <X className="w-4 h-4 text-muted" />
            </button>
          )}
        </div>
      </form>

      {/* Category filters */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat.slug)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 border',
              activeCategory === cat.slug
                ? 'bg-brand-yellow text-brand-black border-brand-yellow'
                : 'bg-surface border-border-light text-muted hover:bg-surface-hover hover:text-brand-black'
            )}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
