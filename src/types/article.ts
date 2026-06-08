export type ArticleStatus =
  | 'draft'
  | 'imported'
  | 'summarized'
  | 'published'
  | 'archived'
  | 'rejected'
  | 'duplicate'
  | 'error';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
}

export interface NewsSource {
  id: string;
  name: string;
  url: string;
  logoUrl?: string;
  isActive: boolean;
}

export interface AISummary {
  id: string;
  articleId: string;
  summary: string;
  tags: string[];
  category: string;
  alternativeHeadlines: string[];
  seoDescription: string;
  generatedAt: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  imageUrl: string;
  videoUrl?: string;
  sourceName: string;
  sourceUrl: string;
  author: string;
  category: Category;
  tags: Tag[];
  publishedAt: string;
  importedAt: string;
  isBreaking: boolean;
  isVideo: boolean;
  aiSummary?: string;
  status: ArticleStatus;
  createdAt: string;
  updatedAt: string;
}

export interface StoryItem {
  id: string;
  title: string;
  imageUrl: string;
  category: Category;
  isBreaking: boolean;
  isNew: boolean;
  articleSlug: string;
}

export interface ArticleClassification {
  category: string;
  tags: string[];
  sentiment: 'positive' | 'neutral' | 'negative';
  urgency: 'low' | 'medium' | 'high' | 'breaking';
}
