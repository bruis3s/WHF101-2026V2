import type { MetadataRoute } from 'next';
import { getCaseStudy, getCaseStudySlugs } from '@/lib/data';

const BASE_URL = 'https://hafwerks.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/werks`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/werks/list`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${BASE_URL}/explore`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${BASE_URL}/information`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/archive`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  // Deduplicate alias slugs so only canonical project URLs are indexed
  const canonicalSlugs = Array.from(
    new Set(
      getCaseStudySlugs()
        .map((slug) => getCaseStudy(slug)?.slug)
        .filter((slug): slug is string => Boolean(slug))
    )
  );

  const projectRoutes: MetadataRoute.Sitemap = canonicalSlugs.map((slug) => ({
    url: `${BASE_URL}/werks/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes];
}
