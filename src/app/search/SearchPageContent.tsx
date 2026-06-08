'use client';

import { useSearchParams } from 'next/navigation';
import SearchBar from '@/components/search/SearchBar';
import NewsCard from '@/components/feed/NewsCard';
import { articles, videoArticles } from '@/lib/mock-data';
import { Search } from 'lucide-react';

export default function SearchPageContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';
  const categoryFilter = searchParams.get('category') || '';

  const allArticles = [...articles, ...videoArticles];

  let results = allArticles;

  if (query) {
    const q = query.toLowerCase();
    results = results.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.content.toLowerCase().includes(q) ||
        a.tags.some((t) => t.name.toLowerCase().includes(q)) ||
        a.category.name.toLowerCase().includes(q) ||
        a.sourceName.toLowerCase().includes(q)
    );
  }

  if (categoryFilter) {
    results = results.filter((a) => a.category.slug === categoryFilter);
  }

  const hasFilters = query || categoryFilter;

  return (
    <main className="max-w-3xl mx-auto px-4 py-6">
      <h1 className="font-heading font-bold text-2xl mb-5">Buscar noticias</h1>

      <SearchBar />

      {/* Results */}
      <div className="mt-6">
        {hasFilters && (
          <p className="text-sm text-muted mb-4">
            {results.length} resultado{results.length !== 1 ? 's' : ''}
            {query && <> para &quot;<span className="font-semibold text-brand-black">{query}</span>&quot;</>}
            {categoryFilter && <> en <span className="font-semibold text-brand-black">{categoryFilter}</span></>}
          </p>
        )}

        {results.length > 0 ? (
          <div className="space-y-5">
            {results.map((article, index) => (
              <NewsCard key={article.id} article={article} index={index} />
            ))}
          </div>
        ) : hasFilters ? (
          <div className="text-center py-16">
            <Search className="w-12 h-12 text-brand-gray mx-auto mb-3" />
            <p className="text-lg font-semibold text-brand-black mb-1">
              No se encontraron resultados
            </p>
            <p className="text-sm text-muted">
              Intenta con otros términos o categorías
            </p>
          </div>
        ) : (
          <div className="text-center py-16">
            <Search className="w-12 h-12 text-brand-gray mx-auto mb-3" />
            <p className="text-lg font-semibold text-brand-black mb-1">
              Busca lo que te interesa
            </p>
            <p className="text-sm text-muted">
              Escribe un tema, lugar o categoría para encontrar noticias
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
