import type { MetadataRoute } from 'next';
import { getAllPages } from "../lib/content";
import { SITE_CONFIG } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;
  const pages = getAllPages();
  const now = new Date();

  // Separate spiritual and legal pages
  const spiritualPages = pages.filter(p => p.category !== 'legal');
  const legalPages = pages.filter(p => p.category === 'legal');

  return [
    // Homepage - highest priority
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    // Spiritual content pages - high priority
    ...spiritualPages.map((p) => ({
      url: `${baseUrl}/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    // Legal pages - lower priority
    ...legalPages.map((p) => ({
      url: `${baseUrl}/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    })),
  ];
}
