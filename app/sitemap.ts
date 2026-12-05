import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/data/site-content';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl.replace(/\/$/, '');
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/posters`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/work`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
  ];
}
