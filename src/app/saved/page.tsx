'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { articles } from '@/lib/mock-data';
import NewsCard from '@/components/feed/NewsCard';
import { Bookmark } from 'lucide-react';

export default function SavedPage() {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('saved_articles') || '[]');
    setSavedIds(saved);
  }, []);

  const savedArticles = articles.filter((a) => savedIds.includes(a.id));

  return (
    <main className="max-w-3xl mx-auto px-4 py-6">
      <div className="mb-6 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <Bookmark className="w-7 h-7 text-brand-yellow" />
          <h1 className="font-heading font-bold text-2xl">Noticias guardadas</h1>
        </div>
        <p className="text-sm text-muted">Tus noticias guardadas para leer después</p>
        <div className="mt-3 h-1 w-16 rounded-full bg-brand-yellow" />
      </div>

      {savedArticles.length > 0 ? (
        <div className="space-y-5">
          {savedArticles.map((article, index) => (
            <NewsCard key={article.id} article={article} index={index} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Bookmark className="w-12 h-12 text-brand-gray mx-auto mb-3" />
          <p className="text-lg font-semibold mb-1">Sin noticias guardadas</p>
          <p className="text-sm text-muted mb-4">
            Guarda noticias que te interesen para leerlas después
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-brand-yellow text-brand-black text-sm font-semibold rounded-xl hover:bg-brand-yellow-light transition-colors"
          >
            Explorar noticias
          </Link>
        </div>
      )}
    </main>
  );
}
