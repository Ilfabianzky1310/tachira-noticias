'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { categories } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { TrendingUp, Flame } from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:block w-56 shrink-0 sticky top-[60px] h-[calc(100vh-60px)] overflow-y-auto py-5 pr-4 scrollbar-hide">
      {/* Categories */}
      <div className="mb-6">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3 px-3">
          Categorías
        </h3>
        <nav className="space-y-0.5">
          {categories.map((cat) => {
            const isActive = pathname === `/category/${cat.slug}`;
            return (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-brand-yellow/15 text-brand-black font-semibold'
                    : 'text-muted hover:bg-surface-hover hover:text-brand-black'
                )}
              >
                <span className="text-base">{cat.icon}</span>
                <span>{cat.name}</span>
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-yellow" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Quick Links */}
      <div className="border-t border-border-light pt-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3 px-3">
          Explorar
        </h3>
        <nav className="space-y-0.5">
          <Link
            href="/search"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted hover:bg-surface-hover hover:text-brand-black transition-colors"
          >
            <TrendingUp className="w-4 h-4" />
            <span>Tendencias</span>
          </Link>
          <Link
            href="/videos"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-muted hover:bg-surface-hover hover:text-brand-black transition-colors"
          >
            <Flame className="w-4 h-4" />
            <span>Más leídas</span>
          </Link>
        </nav>
      </div>

      {/* Footer */}
      <div className="mt-6 px-3 pt-4 border-t border-border-light">
        <p className="text-[10px] text-muted leading-relaxed">
          © 2025 Táchira Noticias. Información verificada y actualizada para la región.
        </p>
      </div>
    </aside>
  );
}
