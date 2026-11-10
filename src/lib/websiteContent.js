/* global process */
import { previewPublications } from '../next/preview-publications.js';
import { bulletinPosters, bulletinEvents } from '../next/bulletin-posters.js';

// Server-side only: the reader token is never returned to a page or browser.
export async function loadWebsiteContent({ env = process.env, fetcher = fetch } = {}) {
  if (!env.WEBSITE_CONTENT_API_URL) return { publications: previewPublications, posters: bulletinPosters, events: bulletinEvents };
  const url = new URL(env.WEBSITE_CONTENT_API_URL);
  if (url.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(url.hostname)) throw new Error('Website content requires HTTPS.');
  if (!env.WEBSITE_CONTENT_READ_TOKEN || env.WEBSITE_CONTENT_READ_TOKEN.length < 32) throw new Error('Website reader token is not configured.');
  const response = await fetcher(url, { cache: 'no-store', headers: { Authorization: `Bearer ${env.WEBSITE_CONTENT_READ_TOKEN}` }, signal: AbortSignal.timeout(8000), redirect: 'error' });
  if (!response.ok) throw new Error('Published website content could not be loaded.');
  const result = await response.json();
  if (result.version !== 1 || !Array.isArray(result.items)) throw new Error('Invalid website content feed.');
  // An empty feed is intentionally empty. Never resurrect unpublished local content.
  const publications = result.items.filter(item => item.kind === 'article');
  const posters = result.items.filter(item => ['event', 'deadline', 'announcement'].includes(item.kind));
  return { publications, posters, events: posters.filter(item => item.startsAt), live: true, today: new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()) };
}