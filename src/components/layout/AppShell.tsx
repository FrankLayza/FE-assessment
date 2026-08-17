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

function getPageTitle(pathname: string) {
  if (pathname.startsWith('/classes/')) {
    return 'Class details';
  }

  if (pathname === '/classes') {
    return 'Classes';
  }

  if (pathname.startsWith('/students/')) {
    return 'Student details';
  }

  return 'Dashboard';
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();

  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="min-w-0 bg-background">
          <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur-sm md:px-6">
            <SidebarTrigger className="size-9" />
            <div className="h-5 w-px bg-border" aria-hidden="true" />
            <p className="text-sm font-medium text-muted-foreground">
              {getPageTitle(pathname)}
            </p>
          </header>
          <div className="flex-1 p-4 md:p-6 lg:p-8">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
