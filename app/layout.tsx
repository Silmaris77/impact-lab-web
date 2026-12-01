import type { Metadata } from 'next';
import { siteMetadata } from '@/lib/content';
import '@fontsource-variable/manrope';
import './globals.css';
import './enhancements.css';

export const metadata: Metadata = {
  ...siteMetadata,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pl"><body>{children}</body></html>;
}
