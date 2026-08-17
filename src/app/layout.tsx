import type { Metadata } from 'next';
import './globals.css';
import { AppShell } from '@/components/layout/AppShell';
import { MSWProvider } from '@/components/MSWProvider';
import { QueryProvider } from '@/components/QueryProvider';

export const metadata: Metadata = {
  title: 'Student Management Dashboard',
  description: 'Frontend Developer Assessment',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <MSWProvider>
          <QueryProvider>
            <AppShell>{children}</AppShell>
          </QueryProvider>
        </MSWProvider>
      </body>
    </html>
  );
}
