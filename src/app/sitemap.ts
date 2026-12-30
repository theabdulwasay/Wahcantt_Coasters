import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://wahcanttcoasters.com';

  return [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/coasters`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/services`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/booking-rules`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${baseUrl}/gallery`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/business-owner`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact`, changeFrequency: 'yearly', priority: 0.8 },
  ];
}
