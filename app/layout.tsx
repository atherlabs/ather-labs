import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import CursorGlow from '@/components/shared/CursorGlow';
import SmoothScroll from '@/components/providers/SmoothScroll';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ather-labs.vercel.app'),
  title: {
    default: 'Ather Labs — Android Apps, AI Systems & Flagship Websites',
    template: '%s | Ather Labs',
  },
  description:
    'Ather Labs is a product engineering studio building custom Android apps, automated AI workflows, and high-converting websites for ambitious businesses and founders.',
  keywords: [
    'Ather Labs',
    'Android app development',
    'AI automation studio',
    'Next.js web development',
    'product engineering studio',
    'India software studio',
  ],
  authors: [{ name: 'Ather Labs' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://ather-labs.vercel.app',
    siteName: 'Ather Labs',
    title: 'Ather Labs — Android Apps, AI Systems & Flagship Websites',
    description:
      'Product engineering studio building custom Android apps, automated AI workflows, and high-converting websites.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ather Labs — Android Apps, AI Systems & Flagship Websites',
    description:
      'Product engineering studio building custom Android apps, automated AI workflows, and high-converting websites.',
  },
  icons: {
    icon: [{ url: '/favicon.ico' }],
    shortcut: '/favicon.ico',
    apple: [{ url: '/favicon.ico' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#060608] text-[#F5F5F7] antialiased overflow-x-clip font-body">
        <SmoothScroll>
          <CursorGlow />
          <div className="relative min-h-screen flex flex-col">
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
