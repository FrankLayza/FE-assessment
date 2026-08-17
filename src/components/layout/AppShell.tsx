'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AppSidebar } from '@/components/layout/AppSidebar';
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Search } from 'lucide-react';

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [globalSearch, setGlobalSearch] = useState('');

  const isApplicationRoute =
    pathname === '/' ||
    pathname.startsWith('/classes') ||
    pathname.startsWith('/students');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (globalSearch.trim()) {
      router.push(`/classes?search=${encodeURIComponent(globalSearch.trim())}`);
    }
  };

  if (!isApplicationRoute) {
    return <>{children}</>;
  }

  return (
    <TooltipProvider>
      <SidebarProvider
        defaultOpen={false}
        style={{ '--sidebar-width-icon': '4.5rem' } as React.CSSProperties}
      >
        <AppSidebar />
        <SidebarInset className="min-w-0 bg-white">
          <header className="sticky top-0 z-30 flex h-[76px] shrink-0 items-center justify-between gap-4 bg-white px-5 md:px-6">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="size-9 rounded-xl md:hidden" />
              <div>
                <span className="text-lg font-semibold text-[#171719]">
                  Bright<span className="text-[#FF573B]">Path</span>
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <form
                onSubmit={handleSearchSubmit}
                className="relative hidden w-64 items-center lg:flex"
              >
                <input
                  type="search"
                  aria-label="Search classes or students"
                  placeholder="Search"
                  value={globalSearch}
                  onChange={(event) => setGlobalSearch(event.target.value)}
                  className="h-10 w-full rounded-full border-0 bg-[#F0F2F4] px-4 pr-11 text-sm text-[#171719] outline-none placeholder:text-[#6B7280] focus:ring-2 focus:ring-[#FF573B]/30"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="absolute right-1 flex size-8 items-center justify-center rounded-full bg-[#FF573B] text-white outline-none transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-[#FF573B]/40 active:scale-95"
                >
                  <Search className="size-4" aria-hidden="true" />
                </button>
              </form>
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

          <div className="flex-1 px-5 pb-5 md:px-6 md:pb-6">
            <div className="w-full">{children}</div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
