'use client';

import Link from 'next/link';
import { Article } from '@/types/article';
import Badge from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';
import { Play, Sparkles, Clock } from 'lucide-react';

interface VideoCardProps {
  article: Article;
  index?: number;
}

export default function VideoCard({ article, index = 0 }: VideoCardProps) {
  return (
    <Link
      href={`/article/${article.slug}`}
      className="group block animate-fade-in-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-brand-black">
        <img
          src={article.imageUrl}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90"
          loading="lazy"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/20 to-transparent" />

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-brand-yellow/80 transition-all duration-300 group-hover:scale-110">
            <Play className="w-6 h-6 text-white group-hover:text-brand-black fill-current ml-0.5" />
          </div>
        </div>

        {/* Duration badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 bg-brand-black/60 backdrop-blur-sm rounded-full text-white text-[10px] font-medium">
          <Clock className="w-3 h-3" />
          {Math.floor(Math.random() * 5 + 1)}:{String(Math.floor(Math.random() * 60)).padStart(2, '0')}
        </div>

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <Badge variant="video">{article.category.name}</Badge>
        </div>

        {/* Bottom content */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-white font-heading font-bold text-sm leading-snug line-clamp-2 mb-2">
            {article.title}
          </h3>

          <div className="flex items-center gap-2 text-white/70 text-[11px]">
            <span>{article.sourceName}</span>
            <span>·</span>
            <span>{formatDate(article.publishedAt)}</span>
            {article.aiSummary && (
              <>
                <span>·</span>
                <span className="flex items-center gap-0.5 text-brand-yellow">
                  <Sparkles className="w-3 h-3" /> IA
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
