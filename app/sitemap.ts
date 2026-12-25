import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    {
      url: 'https://ather-labs.vercel.app',
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://ather-labs.vercel.app/pricing',
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://ather-labs.vercel.app/terms',
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: 'https://ather-labs.vercel.app/privacy',
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: 'https://ather-labs.vercel.app/refund-policy',
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ];
}
