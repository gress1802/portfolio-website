import type { Metadata } from 'next';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v14-appRouter';
import '@fontsource-variable/roboto-slab';
import './globals.css';
import ClientLayout from './components/ClientLayout';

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <ClientLayout>{children}</ClientLayout>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}