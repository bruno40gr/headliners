import { loadWebsiteContent } from '../src/lib/websiteContent';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const { publications: previewPublications } = await loadWebsiteContent();
  const baseUrl = 'https://www.headlinermusicacademy.com';
  const now = new Date();

  return [
    '/',
    '/privacy-policy',
    '/terms-and-conditions',
    '/sms-consent',
    '/teachers',
    '/careers',
    '/about/our-story',
    '/about/funding-support',
    '/tiny-keys',
    '/little-rockers',
    '/programs/private-lessons',
    '/programs/band',
    '/services/birthday-parties',
    '/services/private-events',
    '/services/recording-music-production',
    '/services/pa-system-rental',
    '/services/dj-and-events',
    '/services/instrument-setup',
    '/services/rehearsal-space',
    ...previewPublications.map(({ slug }) => `/publications/${slug}`),
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.8,
  }));
}