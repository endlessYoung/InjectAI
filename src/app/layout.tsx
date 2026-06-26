import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import { LanguageProvider } from '@/lib/i18n/context';
import { ErrorBoundary } from '@/components/shared/ErrorBoundary';
import { DevLogPanel } from '@/components/shared/DevLogPanel';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    template: '%s | Inject AI',
    default: 'Inject AI — AI Engineering Lab',
  },
  description:
    'Exploring AI Engineering, Intelligent Agents, Android + AI, and Future Software Systems.',
  metadataBase: new URL('https://injectai.dev'),
  openGraph: {
    title: 'Inject AI — AI Engineering Lab',
    description:
      'Exploring AI Engineering, Intelligent Agents, Android + AI, and Future Software Systems.',
    url: 'https://injectai.dev',
    siteName: 'Inject AI',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inject AI — AI Engineering Lab',
    description:
      'Exploring AI Engineering, Intelligent Agents, Android + AI, and Future Software Systems.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          <LanguageProvider>
          <div className="relative flex min-h-screen flex-col">
            <Nav />
            <main className="flex-1 pt-16">
              <ErrorBoundary source="page-content">
                {children}
              </ErrorBoundary>
            </main>
            <Footer />
            <DevLogPanel />
          </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
