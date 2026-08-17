'use client';

import { usePathname } from 'next/navigation';
import { AppSidebar } from '@/components/layout/AppSidebar';
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { TooltipProvider } from '@/components/ui/tooltip';

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();

  const isApplicationRoute =
    pathname === '/' ||
    pathname.startsWith('/classes') ||
    pathname.startsWith('/students');

  if (!isApplicationRoute) {
    return <>{children}</>;
  }

  return (
    <TooltipProvider>
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-100 -translate-y-20 rounded-lg bg-[#171719] px-4 py-2.5 text-sm font-semibold text-white shadow-lg outline-none transition-transform duration-150 focus-visible:translate-y-0 focus-visible:ring-2 focus-visible:ring-[#FF573B] focus-visible:ring-offset-2 motion-reduce:transition-none"
      >
        Skip to main content
      </a>
      <SidebarProvider
        defaultOpen={false}
        style={{ '--sidebar-width-icon': '4.5rem' } as React.CSSProperties}
      >
        <AppSidebar />
        <SidebarInset className="min-w-0 bg-white">
          <header className="sticky top-0 z-30 flex h-19 shrink-0 items-center justify-between gap-4 bg-white px-5 md:px-6">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="size-9 rounded-xl md:hidden" />
              <div>
                <span className="text-lg font-semibold text-[#171719]">
                  Bright<span className="text-[#FF573B]">Path</span>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 sm:flex">
                <span className="flex size-9 items-center justify-center rounded-full bg-[#171719] text-xs font-semibold text-white">
                  SA
                </span>
                <span className="hidden leading-tight xl:block">
                  <span className="block text-xs font-semibold text-[#171719]">School Admin</span>
                  <span className="block text-[11px] text-[#667085]">Administrator</span>
                </span>
              </div>
            </div>
          </header>

          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 scroll-mt-24 px-5 pb-5 outline-none md:px-6 md:pb-6"
          >
            <div className="w-full">{children}</div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
