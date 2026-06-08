'use client';

import { Ad } from '@/types/ad';
import Badge from '@/components/ui/Badge';
import { ExternalLink } from 'lucide-react';
import { useEffect } from 'react';
import { recordImpression } from '@/lib/ads';

interface AdCardProps {
  ad: Ad;
}

export default function AdCard({ ad }: AdCardProps) {
  useEffect(() => {
    recordImpression(ad.id, window.location.pathname);
  }, [ad.id]);

  const handleClick = () => {
    if (typeof window !== 'undefined') {
      const clicks = JSON.parse(localStorage.getItem('ad_clicks') || '[]');
      clicks.push({ adId: ad.id, page: window.location.pathname, timestamp: new Date().toISOString() });
      localStorage.setItem('ad_clicks', JSON.stringify(clicks));
    }
  };

  return (
    <div className="bg-surface rounded-2xl border border-border-light overflow-hidden animate-fade-in">
      {/* Sponsored label */}
      <div className="px-4 pt-3 pb-1 flex items-center gap-2">
        <Badge variant="sponsored">Patrocinado</Badge>
        <span className="text-[11px] text-muted">{ad.advertiser}</span>
      </div>

      {/* Image */}
      <a
        href={ad.targetUrl}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="block relative aspect-[2/1] overflow-hidden mx-4 rounded-xl"
        onClick={handleClick}
      >
        <img
          src={ad.imageUrl}
          alt={ad.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
      </a>

      {/* Content */}
      <div className="p-4 pt-3">
        <h3 className="font-heading font-semibold text-base leading-snug mb-1">{ad.title}</h3>
        <p className="text-sm text-muted line-clamp-2 mb-3">{ad.description}</p>

        <a
          href={ad.targetUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          onClick={handleClick}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-yellow text-brand-black text-sm font-semibold rounded-xl hover:bg-brand-yellow-light transition-colors"
        >
          Más información <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
