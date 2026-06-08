import { Metadata } from 'next';
import { articles, categories, ads } from '@/lib/mock-data';
import { LayoutDashboard, Newspaper, FolderOpen, Megaphone, Tags, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Panel de administración',
  description: 'Panel de administración de Táchira Noticias.',
};

export default function AdminPage() {
  const stats = [
    { label: 'Noticias', value: articles.length, icon: Newspaper, color: 'bg-brand-yellow/15 text-brand-yellow' },
    { label: 'Categorías', value: categories.length, icon: FolderOpen, color: 'bg-blue-50 text-blue-500' },
    { label: 'Anuncios', value: ads.length, icon: Megaphone, color: 'bg-green-50 text-green-500' },
    { label: 'Con IA', value: articles.filter((a) => a.aiSummary).length, icon: Sparkles, color: 'bg-purple-50 text-purple-500' },
  ];

  return (
    <main className="max-w-5xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8 animate-fade-in">
        <div className="w-10 h-10 rounded-xl bg-brand-black flex items-center justify-center">
          <LayoutDashboard className="w-5 h-5 text-brand-yellow" />
        </div>
        <div>
          <h1 className="font-heading font-bold text-2xl">Panel de Administración</h1>
          <p className="text-sm text-muted">Gestiona el contenido de Táchira Noticias</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-surface border border-border-light rounded-2xl p-4 animate-fade-in-up"
            >
              <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-2xl font-bold font-heading">{stat.value}</p>
              <p className="text-xs text-muted">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Recent Articles Table */}
      <div className="bg-surface border border-border-light rounded-2xl overflow-hidden mb-8">
        <div className="px-5 py-4 border-b border-border-light flex items-center gap-2">
          <Newspaper className="w-4 h-4 text-muted" />
          <h2 className="font-heading font-semibold text-base">Noticias recientes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-background text-muted text-xs uppercase tracking-wider">
                <th className="text-left px-5 py-3 font-semibold">Título</th>
                <th className="text-left px-5 py-3 font-semibold">Categoría</th>
                <th className="text-left px-5 py-3 font-semibold">Estado</th>
                <th className="text-left px-5 py-3 font-semibold">IA</th>
                <th className="text-left px-5 py-3 font-semibold">Fuente</th>
              </tr>
            </thead>
            <tbody>
              {articles.slice(0, 10).map((article) => (
                <tr key={article.id} className="border-t border-border-light hover:bg-surface-hover transition-colors">
                  <td className="px-5 py-3 max-w-xs">
                    <p className="font-medium line-clamp-1">{article.title}</p>
                  </td>
                  <td className="px-5 py-3">
                    <span className="text-xs">{article.category.icon} {article.category.name}</span>
                  </td>
                  <td className="px-5 py-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-green-50 text-green-600 uppercase">
                      {article.status}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    {article.aiSummary ? (
                      <span className="text-brand-yellow">✓</span>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-xs text-muted">{article.sourceName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ads Table */}
      <div className="bg-surface border border-border-light rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border-light flex items-center gap-2">
          <Megaphone className="w-4 h-4 text-muted" />
          <h2 className="font-heading font-semibold text-base">Anuncios activos</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-background text-muted text-xs uppercase tracking-wider">
                <th className="text-left px-5 py-3 font-semibold">Anunciante</th>
                <th className="text-left px-5 py-3 font-semibold">Categoría</th>
                <th className="text-left px-5 py-3 font-semibold">Estado</th>
                <th className="text-left px-5 py-3 font-semibold">Impresiones</th>
                <th className="text-left px-5 py-3 font-semibold">Clics</th>
              </tr>
            </thead>
            <tbody>
              {ads.map((ad) => (
                <tr key={ad.id} className="border-t border-border-light hover:bg-surface-hover transition-colors">
                  <td className="px-5 py-3">
                    <p className="font-medium">{ad.advertiser}</p>
                    <p className="text-xs text-muted line-clamp-1">{ad.title}</p>
                  </td>
                  <td className="px-5 py-3 text-xs capitalize">{ad.category.replace('-', ' ')}</td>
                  <td className="px-5 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                      ad.status === 'active' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'
                    }`}>
                      {ad.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 font-mono text-xs">{ad.impressions.toLocaleString()}</td>
                  <td className="px-5 py-3 font-mono text-xs">{ad.clicks.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Placeholder note */}
      <div className="mt-6 bg-brand-yellow/10 border border-brand-yellow/30 rounded-xl p-4 text-sm">
        <strong>📋 Nota:</strong> Este panel es una vista preliminar. Las funciones de edición, creación y eliminación se habilitarán al conectar la base de datos con Prisma.
      </div>
    </main>
  );
}
