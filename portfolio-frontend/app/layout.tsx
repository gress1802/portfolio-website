import type { Metadata } from 'next';
import './globals.css';
import ClientLayout from './components/ClientLayout';

export const metadata: Metadata = {
  title: 'Joseph Gress — AI Engineer',
  description:
    'Portfolio of Joseph Gress, an AI Engineer at Lean TECHniques building enterprise AI, ML, and LLM solutions on Azure.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}