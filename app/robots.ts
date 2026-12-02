import type { MetadataRoute } from 'next';
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: '*', allow: '/', disallow: ['/demonstracoes/', '/api/'] }, sitemap: 'https://onforge-site.vercel.app/sitemap.xml' }; }
