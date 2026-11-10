import { createHash } from 'node:crypto';
import { previewPublications } from '../src/next/preview-publications.js';
import { bulletinPosters } from '../src/next/bulletin-posters.js';

// Deterministic IDs make importing the same approved records safe to repeat.
const id = key => {
  const hex = createHash('sha256').update(`headliner-website:${key}`).digest('hex').slice(0, 32);
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
};
const articles = previewPublications.map(story => ({
  id: id(story.slug), kind: 'article', slug: story.slug, title: story.title,
  summary: story.excerpt, image: story.image, imageAlt: story.alt, category: story.category,
  publicationDate: story.publishedAt, credit: story.credit || '',
  body: story.body.filter(block => block.type === 'paragraph').map(block => block.text).join('\n\n'),
  bodyImages: story.body.filter(block => block.type === 'image').map(({ src, alt, caption }) => ({ src, alt, ...(caption ? { caption } : {}) })),
  ctaLabel: story.source?.label || '', ctaUrl: story.source?.url || '',
}));
const posters = bulletinPosters.map(poster => ({
  id: id(poster.title), kind: 'announcement', title: poster.title, summary: poster.description,
  artwork: 'upload', artworkImage: poster.flyerImage, artworkAlt: poster.flyerAlt,
}));
// Past dated flyers are deliberately imported as notices for editorial review;
// they must not be silently re-created as upcoming events.
console.log(JSON.stringify({ version: 1, items: [...articles, ...posters] }, null, 2));