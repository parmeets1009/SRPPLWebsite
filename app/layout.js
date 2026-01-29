import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Satindarpal Rubber Products - Industrial Sealing Solutions',
  description: 'Leading manufacturer of industrial rubber sealing solutions for Oil & Gas, Automotive, and Petrochemical industries. ISO 9001:2015 certified with 15 years of zero-failure reliability.',
  keywords: 'rubber seals, packer elements, o-rings, industrial seals, oil and gas seals, HNBR, Viton, NBR, EPDM, cementing plugs, swab cups',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}