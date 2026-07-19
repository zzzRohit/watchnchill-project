import type { Metadata } from 'next';
import './globals.css';
import { SocketProvider } from '@/contexts/socket-provider';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from '@/contexts/theme-provider';
import { cn } from '@/lib/utils';
import { heading, base, subheading } from '@/constants/fonts';
import AppNavbar from '@/components/layout/app-navbar';
import { UmamiAnalytics } from '@/components/analytics/umami';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
const ogImage = 'https://ik.imagekit.io/3phdnlhoo3/Screenshot%20from%202026-02-03%2014-30-48.png';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'WatchNChill - Watch YouTube Together with Friends',
    template: '%s | WatchNChill',
  },
  description: 'Host synchronized watch parties with friends. Share a link, sync playback, chat live, and enjoy YouTube together. No installs required.',
  keywords: [
    'watch party',
    'watch together',
    'synchronized video',
    'YouTube watch party',
    'video sync',
    'watch with friends',
    'online watch party',
    'group video watching',
    'synchronized playback',
    'video chat',
    'watch party app',
    'stream together',
  ],
  authors: [{ name: 'Rohit', url: 'https://www.linkedin.com/in/rohitxcodes/' }],
  creator: 'Rohit',
  publisher: 'WatchNChill',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'WatchNChill',
    title: 'WatchNChill - Watch YouTube Together with Friends',
    description: 'Host synchronized watch parties with friends. Share a link, sync playback, chat live, and enjoy YouTube together. No installs required.',
    images: [
      {
        url: ogImage,
        width: 1920,
        height: 1080,
        alt: 'WatchNChill dashboard (dark mode)',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WatchNChill - Watch YouTube Together with Friends',
    description: 'Host synchronized watch parties with friends. Share a link, sync playback, chat live, and enjoy YouTube together.',
    images: [ogImage],
    creator: '@rohitxdev',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your verification codes here when available
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // yahoo: 'your-yahoo-verification-code',
  },
  alternates: {
    canonical: siteUrl,
  },
  category: 'entertainment',
  icons: {
    icon: '/logo.webp',
    shortcut: '/logo.webp',
    apple: '/logo.webp',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'WatchNChill',
    description: 'Host synchronized watch parties with friends. Share a link, sync playback, chat live, and enjoy YouTube together.',
    url: siteUrl,
    applicationCategory: 'EntertainmentApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '100',
    },
    screenshot: ogImage,
    featureList: [
      'Synchronized video playback',
      'Real-time chat',
      'YouTube integration',
      'Room creation and sharing',
      'No installation required', 
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background text-foreground antialiased font-heading overflow-x-hidden !scrollbar-hide",
          base.variable,
          heading.variable,
          subheading.variable,
        )}
      >        
        <ThemeProvider>
            <SocketProvider>
              <UmamiAnalytics />
              <div className="min-h-screen bg-background bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-950/30 via-background to-background">
                <AppNavbar />
                <main className="container mx-auto px-4 py-4 md:py-6">{children}</main>
              </div>
              <Toaster richColors />
            </SocketProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
