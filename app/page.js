import HomePreview from '../src/next/HomePreview';
import { HomeDesignFrame } from '../src/next/ReleaseFrames';
import { loadWebsiteContent } from '../src/lib/websiteContent';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Headliner Music Academy | Rocklin, CA',
  description:
    'Private, semi-private, and group music lessons in Rocklin, CA. Inspiring the next generation of musicians through premium, personalized education.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Headliner Music Academy | Rocklin, CA',
    description:
      'Private, semi-private, and group music lessons in Rocklin, CA. Inspiring the next generation of musicians through premium, personalized education.',
    url: 'https://www.headlinermusicacademy.com',
  },
};

export default async function Page() {
  const content = await loadWebsiteContent();
  return <HomeDesignFrame><HomePreview content={content} /></HomeDesignFrame>;
}