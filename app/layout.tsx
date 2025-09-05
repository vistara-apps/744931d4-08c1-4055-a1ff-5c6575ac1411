import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'BaseDeliver - Decentralized Delivery Marketplace',
  description: 'Decentralize your deliveries, earn on Base. A peer-to-peer delivery marketplace with dynamic bounties.',
  keywords: ['delivery', 'marketplace', 'Base', 'blockchain', 'decentralized'],
  openGraph: {
    title: 'BaseDeliver',
    description: 'Decentralize your deliveries, earn on Base',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
