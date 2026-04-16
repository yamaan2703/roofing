import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'RoofPro — Strong, Reliable Roofing You Can Trust',
  description:
    'Professional roofing services for homes and businesses. Roof installation, repair, replacement, leak detection & 24/7 emergency roofing. Licensed & insured with 10+ years experience.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
