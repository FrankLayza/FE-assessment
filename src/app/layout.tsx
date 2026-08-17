import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { AppShell } from '@/components/layout/AppShell';
import { MSWProvider } from '@/components/MSWProvider';
import { QueryProvider } from '@/components/QueryProvider';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'BrightPath | School & Student Management Dashboard',
  description: 'Modern School Administration & Student Management Platform',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="font-sans antialiased">
        <MSWProvider>
          <QueryProvider>
            <AppShell>{children}</AppShell>
          </QueryProvider>
        </MSWProvider>
      </body>
    </html>
  );
}
