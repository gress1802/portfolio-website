import type { Metadata } from 'next';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import '@fontsource-variable/roboto-slab';
import './globals.css';
import ClientLayout from './components/ClientLayout';
import { contact } from './data/portfolioData';

const title = 'Joseph Gress — Senior Forward Deployed AI Engineer';
const description =
  'Portfolio of Joseph Gress, a Senior Forward Deployed AI Engineer at Lean TECHniques building enterprise AI, ML, and LLM solutions on Azure.';

export const metadata: Metadata = {
  metadataBase: new URL('https://josephgress.dev'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Joseph Gress',
    title,
    description,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: title }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Joseph Gress',
  url: 'https://josephgress.dev',
  jobTitle: 'Senior Forward Deployed AI Engineer',
  worksFor: { '@type': 'Organization', name: 'Lean TECHniques' },
  sameAs: [contact.github, contact.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <AppRouterCacheProvider>
          <ClientLayout>{children}</ClientLayout>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}