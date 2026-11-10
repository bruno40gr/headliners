import { notFound } from 'next/navigation';
import HomePreview from '../../../src/next/HomePreview';
import { HomeDesignFrame } from '../../../src/next/ReleaseFrames';
import { loadWebsiteContent } from '../../../src/lib/websiteContent';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { publications: previewPublications } = await loadWebsiteContent();
  const publication = previewPublications.find(item => item.slug === slug);
  if (!publication) notFound();
  const path = `/publications/${slug}`;
  return {
    title: publication.title,
    description: publication.excerpt,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      title: publication.title,
      description: publication.excerpt,
      url: `https://www.headlinermusicacademy.com${path}`,
      images: [{ url: publication.image, alt: publication.alt }],
      ...(publication.publishedAt ? { publishedTime: publication.publishedAt } : {}),
    },
  };
}

export default async function PublicationPage({ params }) {
  const { slug } = await params;
  const content = await loadWebsiteContent();
  const previewPublications = content.publications;
  if (!previewPublications.some(publication => publication.slug === slug)) notFound();
  return <HomeDesignFrame><HomePreview publicationSlug={slug} content={content} /></HomeDesignFrame>;
}