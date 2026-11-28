import type { MetadataRoute } from 'next';
import { indexableRoutes, SITE_URL } from '../lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return indexableRoutes.map((route) => ({
    url: route === '/' ? SITE_URL : `${SITE_URL}${route}`,
    changeFrequency: route === '/' || route === '/realizacje' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : route === '/realizacje' || route === '/kontakt' ? 0.8 : 0.6,
  }));
}
