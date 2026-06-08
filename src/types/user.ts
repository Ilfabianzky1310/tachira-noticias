export interface UserInterest {
  categoryId: string;
  categoryName: string;
  enabled: boolean;
}

export interface SavedArticle {
  articleId: string;
  savedAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  bio: string;
  avatarUrl: string;
  interests: UserInterest[];
  savedArticles: SavedArticle[];
  createdAt: string;
}

export interface SearchLog {
  id: string;
  query: string;
  resultsCount: number;
  timestamp: string;
}
