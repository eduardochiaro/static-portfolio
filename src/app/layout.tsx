import type { Metadata, Viewport } from 'next';
import { Red_Hat_Display, Red_Hat_Mono, Red_Hat_Text } from 'next/font/google';
import './globals.css';
import homeData from '@/data/metadata.json';
import Script from 'next/script';

// Display: names and titles, set heavy to carry the logo's weight.
const redHatDisplay = Red_Hat_Display({
  weight: ['700', '900'],
  display: 'swap',
  variable: '--font-red-hat-display',
  subsets: ['latin'],
});

// Running text.
const redHatText = Red_Hat_Text({
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-red-hat-text',
  subsets: ['latin'],
});

// Labels, dates, navigation, buttons and code.
const redHatMono = Red_Hat_Mono({
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-red-hat-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: homeData.home.title,
  description: homeData.home.description,
  metadataBase: new URL(homeData.site.url),
  openGraph: {
    title: homeData.home.title,
    description: homeData.home.description,
    url: homeData.site.url,
    siteName: homeData.home.title,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: homeData.home.title,
    description: homeData.home.description,
  },
};

const gaId = process.env.GOOGLE_ANALYTICS_ID;

export const viewport: Viewport = {
  themeColor: '#0e0d0b',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${redHatDisplay.variable} ${redHatText.variable} ${redHatMono.variable}`}>
      <head>
        <meta name="apple-mobile-web-app-title" content={homeData.home.title} />
      </head>
      <body>
        <a
          href="#main"
          className="focus:bg-accent focus:text-mono-bg sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:px-4 focus:py-2 focus:font-mono focus:text-sm"
        >
          {homeData.a11y.skipLink}
        </a>
        {children}
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
