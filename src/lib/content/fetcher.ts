/**
 * Universal Content Fetcher
 * Fetches page data from WordPress or Payload CMS based on CMS_PROVIDER env var
 */

import type { PageData, SiteConfig } from '@next-wp/content-schema';

// Import both fetchers
import * as wordpressFetcher from './wordpress-fetcher';
import * as payloadFetcher from './payload-fetcher';

// Determine which CMS to use
const CMS_PROVIDER = process.env.CMS_PROVIDER || 'wordpress';
const isPayload = CMS_PROVIDER === 'payload';

// Use the appropriate fetcher based on CMS_PROVIDER
const activeFetcher = isPayload ? payloadFetcher : wordpressFetcher;

/**
 * Fetch page by slug
 */
export async function fetchPageBySlug(slug: string): Promise<PageData> {
  return activeFetcher.fetchPageBySlug(slug);
}

/**
 * Fetch page by ID
 */
export async function fetchPageById(id: string): Promise<PageData> {
  return activeFetcher.fetchPageById(id);
}

/**
 * Fetch all pages
 */
export async function fetchPages(params?: {
  page?: number;
  perPage?: number;
  search?: string;
  template?: 'mobile' | 'saas' | 'startup';
  orderby?: 'date' | 'title' | 'slug';
  order?: 'ASC' | 'DESC';
}): Promise<{ pages: PageData[]; meta: any }> {
  return activeFetcher.fetchPages(params);
}

/**
 * Fetch site configuration
 */
export async function fetchSiteConfig(): Promise<SiteConfig> {
  return activeFetcher.fetchSiteConfig();
}

/**
 * Fetch page for preview (with draft content)
 */
export async function fetchPagePreview(slug: string, token: string): Promise<PageData> {
  return activeFetcher.fetchPagePreview(slug, token);
}

/**
 * Get static paths for all published pages
 */
export async function getStaticPaths(template?: 'mobile' | 'saas' | 'startup') {
  return activeFetcher.getStaticPaths(template);
}

/**
 * Fallback data for when CMS is unavailable
 */
export function getFallbackPageData(slug: string): PageData {
  return wordpressFetcher.getFallbackPageData(slug);
}

/**
 * Fallback site config
 */
export function getFallbackSiteConfig(): SiteConfig {
  return wordpressFetcher.getFallbackSiteConfig();
}
