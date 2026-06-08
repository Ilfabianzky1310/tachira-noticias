'use client';

import Link from 'next/link';
import { Search, Bell, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { categories } from '@/lib/mock-data';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 glass border-b border-border-light">
        {/* Yellow accent line */}
        <div className="h-[3px] bg-gradient-to-r from-brand-yellow via-brand-yellow-light to-brand-yellow" />

        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          {/* Left: Menu + Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-surface-hover transition-colors"
              aria-label="Menú"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-brand-yellow flex items-center justify-center font-bold text-brand-black text-sm font-heading shadow-sm group-hover:shadow-md transition-shadow">
                TN
              </div>
              <span className="hidden sm:block font-heading font-bold text-lg text-brand-black">
                Táchira <span className="text-brand-yellow">Noticias</span>
              </span>
            </Link>
          </div>

          {/* Center: Search (desktop) */}
          <div className="hidden md:flex flex-1 max-w-lg mx-4">
            <Link
              href="/search"
              className="w-full flex items-center gap-2 px-4 py-2 bg-brand-gray/40 rounded-xl text-muted text-sm hover:bg-brand-gray/60 transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>Buscar noticias, temas o lugares…</span>
            </Link>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-surface-hover transition-colors"
              aria-label="Buscar"
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              href="/profile"
              className="relative p-2 rounded-xl hover:bg-surface-hover transition-colors"
              aria-label="Notificaciones"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-red rounded-full" />
            </Link>

            <Link
              href="/profile"
              className="ml-1 w-8 h-8 rounded-full bg-brand-yellow flex items-center justify-center text-brand-black font-bold text-xs shadow-sm hover:shadow-md transition-shadow"
            >
              TN
            </Link>
          </div>
        </div>

        {/* Mobile search bar */}
        {searchOpen && (
          <div className="md:hidden px-4 pb-3 animate-fade-in">
            <form action="/search" className="flex items-center gap-2 px-4 py-2.5 bg-brand-gray/40 rounded-xl">
              <Search className="w-4 h-4 text-muted" />
              <input
                type="search"
                name="q"
                placeholder="Buscar noticias, temas o lugares…"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
                autoFocus
              />
            </form>
          </div>
        )}
      </header>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-brand-black/40" onClick={() => setMenuOpen(false)} />
          <nav className="absolute left-0 top-0 bottom-0 w-72 bg-surface shadow-2xl animate-slide-in-right p-6 pt-20">
            <div className="space-y-1">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium hover:bg-surface-hover transition-colors"
                >
                  <span className="text-lg">{cat.icon}</span>
                  <span>{cat.name}</span>
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
