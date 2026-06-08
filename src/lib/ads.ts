import { Ad } from '@/types/ad';
import { ads as mockAds } from '@/lib/mock-data';

/**
 * Ad serving service with basic targeting and tracking.
 */

let shownAdIds: string[] = [];

/**
 * Get an ad for a specific placement, optionally matching a category.
 */
export function getAdForPlacement(
  placement: string,
  category?: string
): Ad | null {
  const activeAds = mockAds.filter((ad) => ad.status === 'active');

  // Try to find an ad matching the category and placement
  let candidates = activeAds.filter(
    (ad) =>
      (ad.placement === placement || placement === 'feed') &&
      !shownAdIds.includes(ad.id)
  );

  if (category) {
    const catMatches = candidates.filter((ad) => ad.category === category);
    if (catMatches.length > 0) candidates = catMatches;
  }

  // If all ads have been shown, reset rotation
  if (candidates.length === 0) {
    shownAdIds = [];
    candidates = activeAds;
  }

  if (candidates.length === 0) return null;

  const selected = candidates[Math.floor(Math.random() * candidates.length)];
  shownAdIds.push(selected.id);
  return selected;
}

/**
 * Get ads to insert into a feed. Returns array of [position, ad] tuples.
 */
export function getAdsForFeed(
  totalItems: number,
  interval: number = 5
): Array<{ position: number; ad: Ad }> {
  const feedAds: Array<{ position: number; ad: Ad }> = [];

  for (let i = interval; i < totalItems + interval; i += interval) {
    const ad = getAdForPlacement('feed');
    if (ad) {
      feedAds.push({ position: i, ad });
    }
  }

  return feedAds;
}

/**
 * Record an ad impression (localStorage for MVP).
 */
export function recordImpression(adId: string, page: string): void {
  if (typeof window === 'undefined') return;
  const impressions = JSON.parse(
    localStorage.getItem('ad_impressions') || '[]'
  );
  impressions.push({
    adId,
    page,
    timestamp: new Date().toISOString(),
  });
  localStorage.setItem('ad_impressions', JSON.stringify(impressions));
}

/**
 * Record an ad click (localStorage for MVP).
 */
export function recordClick(adId: string, page: string): void {
  if (typeof window === 'undefined') return;
  const clicks = JSON.parse(localStorage.getItem('ad_clicks') || '[]');
  clicks.push({
    adId,
    page,
    timestamp: new Date().toISOString(),
  });
  localStorage.setItem('ad_clicks', JSON.stringify(clicks));
}
