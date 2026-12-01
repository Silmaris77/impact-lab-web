import type { Metadata } from 'next';
import { siteMetadata } from '@/lib/content';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { SectionScaffolds } from '@/components/section-scaffolds';
import { AnchorDetails } from '@/components/anchor-details';
import { SectionReveal } from '@/components/section-reveal';

export const metadata: Metadata = {
  openGraph: {
    ...siteMetadata,
    siteName: 'Impact Lab',
    locale: 'pl_PL',
    type: 'website',
  },
  twitter: { card: 'summary', ...siteMetadata },
};

export default function Home() {
  return <><AnchorDetails/><SectionReveal/><a href="#main" className="skip-link">Przejdź do treści</a><Header/><main id="main" tabIndex={-1}><Hero/><SectionScaffolds/></main></>;
}
