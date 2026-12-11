import type { Metadata } from 'next';

// Site-wide defaults for all marketing routes (/, /blog, /docs). Per-page
// metadata (canonical, openGraph.url, images) is set by each page/segment so
// that page-specific URLs never leak here. The homepage OG image comes from the
// `opengraph-image` file convention in this segment.
export const metadata: Metadata = {
  description:
    'Chat9 was a support chatbot that answered from a company\'s own documentation. The service has shut down; the source code is available.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    siteName: 'Chat9',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
