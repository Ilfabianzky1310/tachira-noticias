'use client';

import Link from 'next/link';
import { Article } from '@/types/article';
import Badge from '@/components/ui/Badge';
import { formatDate, cn } from '@/lib/utils';
import { Bookmark, Share2, ExternalLink, Sparkles, BookmarkCheck } from 'lucide-react';
import { useState, useEffect } from 'react';

interface NewsCardProps {
  article: Article;
  index?: number;
}

export default function NewsCard({ article, index = 0 }: NewsCardProps) {
  const [saved, setSaved] = useState(false);
  const [showShare, setShowShare] = useState(false);

  useEffect(() => {
    const savedArticles = JSON.parse(localStorage.getItem('saved_articles') || '[]');
    setSaved(savedArticles.includes(article.id));
  }, [article.id]);

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const savedArticles = JSON.parse(localStorage.getItem('saved_articles') || '[]');
    if (saved) {
      const filtered = savedArticles.filter((id: string) => id !== article.id);
      localStorage.setItem('saved_articles', JSON.stringify(filtered));
    } else {
      savedArticles.push(article.id);
      localStorage.setItem('saved_articles', JSON.stringify(savedArticles));
    }
    setSaved(!saved);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.share) {
      try {
        await navigator.share({
          title: article.title,
          text: article.summary,
          url: `/article/${article.slug}`,
        });
      } catch { /* user cancelled */ }
    } else {
      setShowShare(true);
      navigator.clipboard.writeText(`${window.location.origin}/article/${article.slug}`);
      setTimeout(() => setShowShare(false), 2000);
    }
  };

  return (
    <article
      className="bg-surface rounded-2xl border border-border-light overflow-hidden card-hover animate-fade-in-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <Link href={`/article/${article.slug}`} className="block relative aspect-[16/9] overflow-hidden">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />

        {/* Badges overlay */}
        <div className="absolute top-3 left-3 flex gap-2">
          {article.isBreaking && <Badge variant="breaking">Última Hora</Badge>}
          {article.isVideo && <Badge variant="video">▶ Video</Badge>}
        </div>

        {/* Category badge */}
        <div className="absolute bottom-3 left-3">
          <Badge variant="category">{article.category.icon} {article.category.name}</Badge>
        </div>

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/30 via-transparent to-transparent" />
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Source & Date */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2 text-xs text-muted">
            <span className="font-medium">{article.sourceName}</span>
            <span>·</span>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </div>
          {article.aiSummary && (
            <Badge variant="ai">
              <Sparkles className="w-3 h-3" /> IA
            </Badge>
          )}
        </div>

        {/* Title */}
        <Link href={`/article/${article.slug}`}>
          <h2 className="font-heading font-bold text-lg leading-snug mb-2 line-clamp-2 hover:text-brand-yellow transition-colors">
            {article.title}
          </h2>
        </Link>

        {/* Summary */}
        <p className="text-sm text-muted leading-relaxed line-clamp-2 mb-3">
          {article.aiSummary || article.summary}
        </p>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2 border-t border-border-light">
          <Link
            href={`/article/${article.slug}`}
            className="text-xs font-semibold text-brand-yellow hover:text-brand-yellow-dark transition-colors px-3 py-1.5 rounded-lg hover:bg-brand-yellow/10"
          >
            Leer más
          </Link>

          <div className="flex-1" />

          <button
            onClick={handleSave}
            className={cn(
              'p-2 rounded-lg transition-all duration-200',
              saved
                ? 'text-brand-yellow bg-brand-yellow/10'
                : 'text-muted hover:text-brand-black hover:bg-surface-hover'
            )}
            aria-label={saved ? 'Quitar de guardados' : 'Guardar'}
          >
            {saved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
          </button>

          <div className="relative">
            <button
              onClick={handleShare}
              className="p-2 rounded-lg text-muted hover:text-brand-black hover:bg-surface-hover transition-colors"
              aria-label="Compartir"
            >
              <Share2 className="w-4 h-4" />
            </button>
            {showShare && (
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-brand-black text-white text-[10px] px-2 py-1 rounded whitespace-nowrap animate-fade-in">
                ¡Enlace copiado!
              </span>
            )}
          </div>

          <a
            href={article.sourceUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="p-2 rounded-lg text-muted hover:text-brand-black hover:bg-surface-hover transition-colors"
            aria-label="Ver fuente original"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
