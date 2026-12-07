import { nearbyPlaces } from '@/data/nearby';
import { MetadataRoute } from 'next';
import { getBaseUrl } from '@/lib/env';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const locales = ['zh', 'en', 'es'];
  const routes = ['', '/privacy-policy', '/terms-of-service', '/cookie-settings', ...nearbyPlaces.map(p => '/nearby/' + p.slug)];

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const route of routes) {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        alternates: {
          languages: Object.fromEntries(locales.map(language => [language, `${baseUrl}/${language}${route}`])),
        },
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.5,
      });
    }
  }

  return sitemap;
}
