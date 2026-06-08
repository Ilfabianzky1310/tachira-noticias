'use client';

import { useState, useEffect } from 'react';
import { mockUserProfile, articles } from '@/lib/mock-data';
import InterestSelector from '@/components/profile/InterestSelector';
import NewsCard from '@/components/feed/NewsCard';
import { Bookmark, Settings, TrendingUp, Heart } from 'lucide-react';

export default function ProfilePageContent() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<'saved' | 'recommended' | 'interests'>('saved');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('saved_articles') || '[]');
    setSavedIds(saved);
  }, []);

  const savedArticles = articles.filter((a) => savedIds.includes(a.id));
  const recommendedArticles = articles.slice(0, 5);

  const tabs = [
    { id: 'saved' as const, label: 'Guardados', icon: Bookmark, count: savedIds.length },
    { id: 'recommended' as const, label: 'Para ti', icon: TrendingUp },
    { id: 'interests' as const, label: 'Intereses', icon: Settings },
  ];

  return (
    <main className="max-w-3xl mx-auto px-4 py-6">
      {/* Profile Header */}
      <div className="text-center mb-8 animate-fade-in">
        <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-brand-yellow flex items-center justify-center text-brand-black text-2xl font-bold font-heading shadow-lg">
          TN
        </div>
        <h1 className="font-heading font-bold text-xl mb-1">{mockUserProfile.name}</h1>
        <p className="text-sm text-muted max-w-md mx-auto">{mockUserProfile.bio}</p>

        {/* Stats */}
        <div className="flex items-center justify-center gap-6 mt-4 text-sm">
          <div className="text-center">
            <p className="font-bold text-brand-black">{savedIds.length}</p>
            <p className="text-xs text-muted">Guardadas</p>
          </div>
          <div className="w-px h-8 bg-border-light" />
          <div className="text-center">
            <p className="font-bold text-brand-black">{mockUserProfile.interests.filter((i) => i.enabled).length}</p>
            <p className="text-xs text-muted">Intereses</p>
          </div>
          <div className="w-px h-8 bg-border-light" />
          <div className="text-center">
            <p className="font-bold text-brand-black">{articles.length}</p>
            <p className="text-xs text-muted">Noticias</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border-light mb-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-all border-b-2 ${
                activeTab === tab.id
                  ? 'border-brand-yellow text-brand-black'
                  : 'border-transparent text-muted hover:text-brand-black'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.count !== undefined && tab.count > 0 && (
                <span className="text-[10px] bg-brand-yellow text-brand-black px-1.5 py-0.5 rounded-full font-bold">
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'saved' && (
          <>
            {savedArticles.length > 0 ? (
              <div className="space-y-5">
                {savedArticles.map((article, index) => (
                  <NewsCard key={article.id} article={article} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Heart className="w-12 h-12 text-brand-gray mx-auto mb-3" />
                <p className="text-lg font-semibold mb-1">Sin noticias guardadas</p>
                <p className="text-sm text-muted">
                  Guarda noticias que te interesen tocando el ícono de marcador
                </p>
              </div>
            )}
          </>
        )}

        {activeTab === 'recommended' && (
          <div className="space-y-5">
            <p className="text-sm text-muted mb-2">
              Noticias seleccionadas basadas en tus intereses
            </p>
            {recommendedArticles.map((article, index) => (
              <NewsCard key={article.id} article={article} index={index} />
            ))}
          </div>
        )}

        {activeTab === 'interests' && (
          <div className="space-y-6">
            <InterestSelector />
            <div className="bg-brand-yellow/10 border border-brand-yellow/30 rounded-xl p-4">
              <p className="text-sm text-brand-black">
                <strong>💡 Personalización:</strong> Selecciona las categorías que te interesan para recibir recomendaciones más relevantes.
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
