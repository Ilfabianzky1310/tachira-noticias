'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import NewsCard from '@/components/feed/NewsCard';
import AdCard from '@/components/ads/AdCard';
import { FeedSkeleton } from '@/components/ui/Skeleton';
import { articles as allArticles, ads } from '@/lib/mock-data';
import { Article } from '@/types/article';
import { Ad } from '@/types/ad';

const PAGE_SIZE = 5;
const AD_INTERVAL = 5;

export default function InfiniteScrollFeed() {
  const [items, setItems] = useState<Article[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerRef = useRef<HTMLDivElement | null>(null);

  const loadMore = useCallback(() => {
    if (loading || !hasMore) return;
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      const start = (page - 1) * PAGE_SIZE;
      const end = start + PAGE_SIZE;

      // Cycle through articles for infinite feel
      const cycledArticles: Article[] = [];
      for (let i = start; i < end; i++) {
        const article = allArticles[i % allArticles.length];
        cycledArticles.push({
          ...article,
          id: `${article.id}-page${page}-${i}`,
        });
      }

      setItems((prev) => [...prev, ...cycledArticles]);
      setPage((p) => p + 1);
      setLoading(false);

      // After 50 items, stop for performance (would be API-driven in production)
      if (page * PAGE_SIZE >= 50) {
        setHasMore(false);
      }
    }, 600);
  }, [page, loading, hasMore]);

  // Initial load
  useEffect(() => {
    loadMore();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMore();
        }
      },
      { threshold: 0.1, rootMargin: '200px' }
    );

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [loadMore, hasMore, loading]);

  // Build feed with ads inserted
  const feedItems: Array<{ type: 'article'; data: Article } | { type: 'ad'; data: Ad }> = [];
  let adIndex = 0;
  const activeAds = ads.filter((a) => a.status === 'active');

  items.forEach((article, index) => {
    feedItems.push({ type: 'article', data: article });

    // Insert ad every AD_INTERVAL items
    if ((index + 1) % AD_INTERVAL === 0 && activeAds.length > 0) {
      feedItems.push({
        type: 'ad',
        data: activeAds[adIndex % activeAds.length],
      });
      adIndex++;
    }
  });

  return (
    <div className="space-y-5">
      {feedItems.map((item, index) => {
        if (item.type === 'ad') {
          return <AdCard key={`ad-${index}`} ad={item.data as Ad} />;
        }
        return (
          <NewsCard
            key={(item.data as Article).id}
            article={item.data as Article}
            index={index % PAGE_SIZE}
          />
        );
      })}

      {/* Loading indicator / Observer target */}
      <div ref={observerRef}>
        {loading && <FeedSkeleton />}
        {!hasMore && (
          <div className="text-center py-8">
            <p className="text-sm text-muted">Has llegado al final del feed</p>
            <p className="text-xs text-brand-gray-dark mt-1">
              Vuelve más tarde para nuevas noticias
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
