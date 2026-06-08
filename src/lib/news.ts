import { Article } from '@/types/article';
import { articles as mockArticles, videoArticles as mockVideos } from '@/lib/mock-data';

/**
 * News/article data service. Uses mock data for MVP.
 */

const allArticles = [...mockArticles, ...mockVideos];

export function getArticles(options?: {
  category?: string;
  search?: string;
  page?: number;
  pageSize?: number;
  isVideo?: boolean;
}): { articles: Article[]; total: number; hasMore: boolean } {
  let filtered = options?.isVideo
    ? mockVideos
    : mockArticles;

  if (options?.category) {
    filtered = filtered.filter(
      (a) => a.category.slug === options.category
    );
  }

  if (options?.search) {
    const query = options.search.toLowerCase();
    filtered = filtered.filter(
      (a) =>
        a.title.toLowerCase().includes(query) ||
        a.summary.toLowerCase().includes(query) ||
        a.content.toLowerCase().includes(query) ||
        a.tags.some((t) => t.name.toLowerCase().includes(query)) ||
        a.category.name.toLowerCase().includes(query)
    );
  }

  const page = options?.page || 1;
  const pageSize = options?.pageSize || 5;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paginated = filtered.slice(start, end);

  return {
    articles: paginated,
    total: filtered.length,
    hasMore: end < filtered.length,
  };
}

export function getArticleBySlug(slug: string): Article | null {
  return allArticles.find((a) => a.slug === slug) || null;
}

export function getRelatedArticles(
  article: Article,
  limit: number = 4
): Article[] {
  return mockArticles
    .filter(
      (a) =>
        a.id !== article.id &&
        (a.category.id === article.category.id ||
          a.tags.some((t) => article.tags.some((at) => at.id === t.id)))
    )
    .slice(0, limit);
}

export function getBreakingArticles(): Article[] {
  return mockArticles.filter((a) => a.isBreaking);
}

export function getArticlesByCategory(categorySlug: string): Article[] {
  return mockArticles.filter((a) => a.category.slug === categorySlug);
}

export function searchArticles(query: string): Article[] {
  const q = query.toLowerCase();
  return allArticles.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.tags.some((t) => t.name.toLowerCase().includes(q))
  );
}
