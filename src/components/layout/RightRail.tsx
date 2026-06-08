import Link from 'next/link';
import { articles, ads } from '@/lib/mock-data';
import Badge from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';
import { ExternalLink } from 'lucide-react';

export default function RightRail() {
  const trendingArticles = articles.slice(0, 5);
  const sidebarAd = ads.find((a) => a.placement === 'sidebar' && a.status === 'active');

  return (
    <aside className="hidden xl:block w-72 shrink-0 sticky top-[60px] h-[calc(100vh-60px)] overflow-y-auto py-5 pl-4 scrollbar-hide">
      {/* Trending */}
      <div className="mb-6">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
          🔥 Tendencias
        </h3>
        <div className="space-y-3">
          {trendingArticles.map((article, index) => (
            <Link
              key={article.id}
              href={`/article/${article.slug}`}
              className="flex gap-3 group"
            >
              <span className="text-2xl font-bold text-brand-gray font-heading leading-none mt-0.5">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium leading-snug line-clamp-2 group-hover:text-brand-yellow transition-colors">
                  {article.title}
                </p>
                <p className="text-xs text-muted mt-1">{formatDate(article.publishedAt)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Sidebar Ad */}
      {sidebarAd && (
        <div className="mb-6">
          <div className="rounded-2xl overflow-hidden border border-border-light bg-surface">
            <div className="relative aspect-[4/3]">
              <img
                src={sidebarAd.imageUrl}
                alt={sidebarAd.title}
                className="w-full h-full object-cover"
              />
              <Badge variant="sponsored" className="absolute top-2 left-2">
                Publicidad
              </Badge>
            </div>
            <div className="p-3">
              <p className="text-sm font-semibold line-clamp-2">{sidebarAd.title}</p>
              <p className="text-xs text-muted mt-1 line-clamp-2">{sidebarAd.description}</p>
              <a
                href={sidebarAd.targetUrl}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-yellow hover:text-brand-yellow-dark transition-colors"
              >
                Más info <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Recommended Categories */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
          Categorías populares
        </h3>
        <div className="flex flex-wrap gap-2">
          {['Deportes', 'Comunidad', 'Cultura', 'Economía', 'Política'].map((cat) => (
            <Link
              key={cat}
              href={`/category/${cat.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}`}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-brand-gray/50 text-brand-black hover:bg-brand-yellow/20 hover:text-brand-black transition-colors"
            >
              {cat}
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-border-light">
        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-muted">
          <Link href="#" className="hover:underline">Acerca de</Link>
          <Link href="#" className="hover:underline">Privacidad</Link>
          <Link href="#" className="hover:underline">Términos</Link>
          <Link href="#" className="hover:underline">Contacto</Link>
        </div>
      </div>
    </aside>
  );
}
