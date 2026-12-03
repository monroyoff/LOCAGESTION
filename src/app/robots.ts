import { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/config/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/listings',
          '/download',
          '/auth/login',
          '/auth/register',
          '/verify/',
          '/privacy',
          '/terms',
          '/delete-account',
        ],
        disallow: [
          '/api/',
          '/admin',
          '/dashboard',
          '/portal',
          '/properties',
          '/leases',
          '/tenants',
          '/payments',
          '/reminders',
          '/incidents',
          '/messages',
          '/auth/verify',
        ],
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
    host: SITE_CONFIG.url,
  };
}
