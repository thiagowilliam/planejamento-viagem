import type { Metadata } from 'next';
import './globals.css';
import { DM_Sans, Inter } from 'next/font/google';

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });
const dmSans = DM_Sans({ variable: '--font-dm-sans', subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Maré',
  description: 'Planejador inteligente de viagens',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
