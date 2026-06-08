export type AdStatus = 'active' | 'paused' | 'expired' | 'draft' | 'pending_review';

export type AdPlacement = 'feed' | 'sidebar' | 'banner' | 'video' | 'story';

export type AdCategory =
  | 'comercio-local'
  | 'restaurantes'
  | 'educacion'
  | 'salud'
  | 'eventos'
  | 'tecnologia'
  | 'servicios'
  | 'turismo';

export interface Ad {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  targetUrl: string;
  advertiser: string;
  category: AdCategory;
  placement: AdPlacement;
  status: AdStatus;
  startsAt: string;
  endsAt: string;
  impressions: number;
  clicks: number;
  createdAt: string;
  updatedAt: string;
}

export interface AdSlot {
  id: string;
  name: string;
  placement: AdPlacement;
  maxAds: number;
}

export interface AdImpression {
  id: string;
  adId: string;
  timestamp: string;
  page: string;
}

export interface AdClick {
  id: string;
  adId: string;
  timestamp: string;
  page: string;
}
