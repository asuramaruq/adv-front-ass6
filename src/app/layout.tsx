import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

// Optimize font loading - prevents CLS (Cumulative Layout Shift)
const inter = Inter({
  subsets: ['latin'],
  display: 'swap', // Ensures text is visible during font load
  variable: '--font-inter',
  preload: true,
});

// SEO Metadata - important for SSR benefits
export const metadata: Metadata = {
  title: 'Project Board - Task Management',
  description: 'A modern project management board with multi-step forms. Built with Next.js for optimal performance and SEO.',
  keywords: ['project management', 'kanban', 'task board', 'react', 'nextjs'],
  authors: [{ name: 'Project Board Team' }],
  openGraph: {
    title: 'Project Board - Task Management',
    description: 'A modern project management board with multi-step forms.',
    type: 'website',
    locale: 'en_US',
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Viewport configuration for mobile optimization
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#667eea',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Preconnect to improve font loading performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
      </head>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
