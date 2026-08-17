'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  GraduationCap,
  LayoutDashboard,
  School,
  LogOut,
  Settings,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from '@/components/ui/sidebar';

const navigationItems = [
  {
    title: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
  },
  {
    title: 'Classes',
    href: '/classes',
    icon: GraduationCap,
  },
];

function isActiveRoute(pathname: string, href: string) {
  if (href === '/') {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="border-r border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-950">
      <SidebarHeader className="border-b border-slate-100 p-4 dark:border-slate-800">
        <Link
          href="/"
          className="flex min-h-10 items-center gap-3 rounded-xl px-1 outline-none focus-visible:ring-2 focus-visible:ring-[#FF5733]"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[#FF5733] text-white shadow-md shadow-[#FF5733]/25">
            <School className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="block truncate text-base font-bold tracking-tight text-slate-900 dark:text-white">
              Bright<span className="text-[#FF5733]">Path</span>
            </span>
            <span className="block truncate text-xs text-slate-500">
              School Dashboard
            </span>
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const active = isActiveRoute(pathname, item.href);

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={active}
                      tooltip={item.title}
                      className={`h-11 rounded-2xl px-3.5 transition-all font-medium ${
                        active
                          ? '!bg-[#FF5733] !text-white shadow-lg shadow-[#FF5733]/30 hover:!bg-[#FF5733] hover:!text-white'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white'
                      }`}
                    >
                      <Icon className={`size-5 ${active ? 'text-white' : ''}`} aria-hidden="true" />
                      <span className="text-sm font-semibold">{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-slate-100 p-3 dark:border-slate-800">
        <div className="flex min-h-10 items-center gap-3 px-1">
          <div className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#FF5733] to-[#2463EB] text-xs font-bold text-white shadow-sm">
            JM
          </div>
          <div className="min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">
              Jordan Mitchell
            </span>
            <span className="block truncate text-xs text-slate-500">
              @j_mitchell
            </span>
          </div>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

