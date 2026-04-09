import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SiteCraft',
  description: 'Real estate development intelligence and presentation platform.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  );
}
