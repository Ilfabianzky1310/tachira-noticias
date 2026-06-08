import { Metadata } from 'next';
import Link from 'next/link';
import { getArticleBySlug, getRelatedArticles } from '@/lib/news';
import { articles, videoArticles } from '@/lib/mock-data';
import Badge from '@/components/ui/Badge';
import NewsCard from '@/components/feed/NewsCard';
import { formatDate } from '@/lib/utils';
import { ArrowLeft, ExternalLink, Sparkles, Calendar, User, Share2 } from 'lucide-react';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const allArticles = [...articles, ...videoArticles];
  return allArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: 'Artículo no encontrado' };

  return {
    title: article.title,
    description: article.aiSummary || article.summary,
    openGraph: {
      title: article.title,
      description: article.aiSummary || article.summary,
      images: [{ url: article.imageUrl, width: 800, height: 500, alt: article.title }],
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [article.author],
      tags: article.tags.map((t) => t.name),
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.aiSummary || article.summary,
      images: [article.imageUrl],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedArticles(article, 3);

  return (
    <main className="max-w-3xl mx-auto px-4 py-6">
      {/* Back button */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-brand-black mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver al inicio
      </Link>

      <article className="animate-fade-in-up">
        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-3">
          <Badge variant="category">
            {article.category.icon} {article.category.name}
          </Badge>
          {article.isBreaking && <Badge variant="breaking">Última Hora</Badge>}
          {article.isVideo && <Badge variant="video">▶ Video</Badge>}
        </div>

        {/* Title */}
        <h1 className="font-heading font-bold text-2xl sm:text-3xl leading-tight mb-4">
          {article.title}
        </h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted mb-6">
          <span className="flex items-center gap-1.5">
            <User className="w-4 h-4" />
            {article.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </span>
          <span className="font-medium text-brand-black">{article.sourceName}</span>
        </div>

        {/* Hero Image */}
        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-6">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover"
          />
          {article.isVideo && (
            <div className="absolute inset-0 flex items-center justify-center bg-brand-black/30">
              <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
                <svg className="w-8 h-8 text-white fill-current ml-1" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          )}
        </div>

        {/* AI Summary */}
        {article.aiSummary && (
          <div className="bg-brand-black/5 border border-brand-black/10 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-brand-yellow" />
              <span className="text-xs font-semibold uppercase tracking-wide text-brand-black">
                Resumen con IA
              </span>
            </div>
            <p className="text-sm leading-relaxed text-brand-black/80">{article.aiSummary}</p>
          </div>
        )}

        {/* Content */}
        <div className="prose prose-lg max-w-none mb-8">
          {article.content.split('\n\n').map((paragraph, index) => (
            <p key={index} className="text-base leading-relaxed text-brand-black/80 mb-4">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Source Attribution */}
        <div className="bg-surface border border-border-light rounded-xl p-4 mb-8 flex items-center justify-between flex-wrap gap-3">
          <div>
            <p className="text-xs text-muted mb-1">Fuente original</p>
            <p className="text-sm font-semibold">{article.sourceName}</p>
          </div>
          <div className="flex gap-2">
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-yellow text-brand-black text-sm font-semibold rounded-xl hover:bg-brand-yellow-light transition-colors"
            >
              Ver fuente <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button className="p-2 rounded-xl border border-border-light hover:bg-surface-hover transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tags */}
        {article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {article.tags.map((tag) => (
              <Link
                key={tag.id}
                href={`/search?q=${tag.name}`}
                className="px-3 py-1 rounded-full text-xs font-medium bg-brand-gray/50 text-muted hover:bg-brand-yellow/20 hover:text-brand-black transition-colors"
              >
                #{tag.name}
              </Link>
            ))}
          </div>
        )}
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-border-light pt-8">
          <h2 className="font-heading font-bold text-xl mb-5">Noticias relacionadas</h2>
          <div className="space-y-5">
            {relatedArticles.map((related, index) => (
              <NewsCard key={related.id} article={related} index={index} />
            ))}
          </div>
        </section>
      )}

      {/* Legal disclaimer */}
      <div className="mt-8 pt-4 border-t border-border-light">
        <p className="text-[11px] text-muted leading-relaxed">
          Este contenido es un resumen informativo de la noticia original. Todos los derechos pertenecen a la fuente original.
          Táchira Noticias no se hace responsable del contenido externo. Para la información completa, visite la fuente original.
        </p>
      </div>
    </main>
  );
}
