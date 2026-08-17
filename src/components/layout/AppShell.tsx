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
import { Bell, Search } from 'lucide-react';

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [globalSearch, setGlobalSearch] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (globalSearch.trim()) {
      router.push(`/classes?search=${encodeURIComponent(globalSearch.trim())}`);
    }
  };

  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="min-w-0 bg-[#F4F6FA] dark:bg-slate-950">
          {/* BrightPath Top Bar */}
          <header className="sticky top-0 z-30 flex h-20 shrink-0 items-center justify-between gap-4 border-b border-slate-200/60 bg-white/90 px-5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90 md:px-8">
            <div className="flex items-center gap-3">
              <SidebarTrigger className="size-10 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800" />
              <div className="hidden sm:block">
                <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  Bright<span className="text-[#FF5733]">Path</span>
                </span>
              </div>
            </div>

            {/* Middle Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="relative hidden md:flex w-full max-w-md items-center"
            >
              <input
                type="text"
                placeholder="Search classes or students..."
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                className="h-11 w-full rounded-full border border-slate-200 bg-slate-50/80 pl-5 pr-12 text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-[#FF5733] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF5733]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-1.5 flex size-8 items-center justify-center rounded-full bg-[#FF5733] text-white shadow-sm transition-transform hover:scale-105 active:scale-95"
              >
                <Search className="size-4" />
              </button>
            </form>

            {/* Right Controls: Notification + Profile */}
            <div className="flex items-center gap-3 sm:gap-4">
              <button
                type="button"
                aria-label="Notifications"
                className="relative flex size-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <Bell className="size-4" />
                <span className="absolute top-2 right-2 size-2 rounded-full bg-[#FF5733] ring-2 ring-white dark:ring-slate-900" />
              </button>

              <div className="flex items-center gap-3">
                <div className="relative flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF5733] to-[#2463EB] text-sm font-bold text-white shadow-md">
                  JM
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-sm font-bold leading-none text-slate-900 dark:text-white">
                    Jordan Mitchell
                  </p>
                  <p className="mt-1 text-xs text-slate-500">@j_mitchell</p>
                </div>
              </div>
            </div>
          </header>

          {/* Main Dashboard Canvas Container */}
          <div className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="mx-auto w-full max-w-[1360px]">
              {children}
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}

