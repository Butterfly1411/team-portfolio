import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CodeSphere - Frontend Developers Team',
  description: 'Professional frontend development team creating beautiful, responsive, and modern web applications using React, Next.js, and TailwindCSS.',
  keywords: 'frontend, development, React, Next.js, TailwindCSS, web development, CodeSphere',
  authors: [{ name: 'CodeSphere Team' }],
  creator: 'CodeSphere',
  publisher: 'CodeSphere',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://codesphere.dev'),
  openGraph: {
    title: 'CodeSphere - Frontend Developers Team',
    description: 'Professional frontend development team creating beautiful, responsive, and modern web applications.',
    url: 'https://codesphere.dev',
    siteName: 'CodeSphere',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'CodeSphere - Frontend Developers Team',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CodeSphere - Frontend Developers Team',
    description: 'Professional frontend development team creating beautiful web applications.',
    creator: '@code_spheree',
    images: ['/og-image.jpg'],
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
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <div id="root">{children}</div>
      </body>
    </html>
  );
}