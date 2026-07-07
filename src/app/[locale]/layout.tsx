import '../globals.css';

import type { Metadata } from 'next';
import Script from 'next/script';
import { NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import type { PropsWithChildren } from 'react';

import { Footer } from '@/components/Footer';
import { Nav } from '@/components/Nav';
import { SkipLink } from '@/components/SkipLink';
import { type Locale } from '@/i18n/routing';
import { cn } from '@/lib/cn';
import { getSiteData } from '@/lib/content/site';
import { THEME_INIT_SCRIPT } from '@/lib/theme/init-script';

import { mono, sans, serif } from '../fonts';

export { generateStaticParams } from '@/i18n/routing';

export const metadata: Metadata = {
  metadataBase: new URL('https://heyivan.dev'),
  title: {
    default: 'Ivan Stetsenko',
    template: '%s · Ivan Stetsenko'
  },
  description: 'Personal site of Ivan Stetsenko — software engineer.',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' }
    ],
    apple: '/apple-touch-icon.png'
  },
  openGraph: {
    type: 'website',
    siteName: 'Ivan Stetsenko'
  },
  twitter: { card: 'summary_large_image' }
};

const LocaleLayout = async ({
  children,
  params
}: PropsWithChildren<{ params: Promise<{ locale: Locale }> }>) => {
  const { locale } = await params;
  setRequestLocale(locale);
  const site = await getSiteData();

  return (
    <html
      lang={locale}
      className={cn(sans.variable, serif.variable, mono.variable)}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="h-dvh overflow-hidden" suppressHydrationWarning>
        <div className="scroll-root flex h-dvh flex-col">
          <NextIntlClientProvider>
            <SkipLink />
            <Nav wordmark={site.wordmark} />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer socialLinks={site.social} />
          </NextIntlClientProvider>
        </div>
        {process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN })}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
};

export default LocaleLayout;
