import { Metadata } from 'next';
import { categories, articles } from '@/lib/mock-data';
import NewsCard from '@/components/feed/NewsCard';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return { title: 'Categoría no encontrada' };

  return {
    title: `${category.name} — Noticias del Táchira`,
    description: category.description,
    openGraph: {
      title: `${category.name} — Táchira Noticias`,
      description: category.description,
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const categoryArticles = articles.filter((a) => a.category.slug === slug);

  return (
    <main className="max-w-3xl mx-auto px-4 py-6">
      {/* Category Header */}
      <div className="mb-6 animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{category.icon}</span>
          <h1 className="font-heading font-bold text-2xl sm:text-3xl">{category.name}</h1>
        </div>
        <p className="text-sm text-muted">{category.description}</p>
        <div className="mt-3 h-1 w-16 rounded-full bg-brand-yellow" />
      </div>

      {/* Articles */}
      {categoryArticles.length > 0 ? (
        <div className="space-y-5">
          {categoryArticles.map((article, index) => (
            <NewsCard key={article.id} article={article} index={index} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-4xl mb-3">{category.icon}</p>
          <p className="text-lg font-semibold text-brand-black mb-1">
            No hay noticias en esta categoría
          </p>
          <p className="text-sm text-muted">Vuelve más tarde para nuevas noticias</p>
        </div>
      )}
    </main>
  );
}
