import { Metadata } from 'next';
import { Suspense } from 'react';
import SearchPageContent from './SearchPageContent';

export const metadata: Metadata = {
  title: 'Buscar noticias',
  description: 'Busca noticias, temas o lugares en Táchira Noticias.',
};

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="max-w-3xl mx-auto px-4 py-6"><div className="h-12 animate-shimmer rounded-2xl" /></div>}>
      <SearchPageContent />
    </Suspense>
  );
}
