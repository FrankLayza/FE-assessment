"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCap,
  LayoutDashboard,
  LogOut,
  School,
  X,
} from "lucide-react";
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
  useSidebar,
} from "@/components/ui/sidebar";

const navigationItems = [
  {
    title: "Dashboard",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "Classes",
    href: "/classes",
    icon: GraduationCap,
  },
];

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppSidebar() {
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();

  return (
    <Sidebar collapsible="icon" className="border-r-0 bg-[#F0F2F4]">
      <SidebarHeader
        className={
          isMobile
            ? "border-b border-black/10 p-4"
            : "h-2 p-0"
        }
      >
        {isMobile && (
          <div className="flex min-h-11 items-center justify-between gap-3">
            <Link
              href="/"
              onClick={() => setOpenMobile(false)}
              className="flex min-w-0 items-center gap-3 rounded-[12px] outline-none focus-visible:ring-2 focus-visible:ring-[#FF573B]/40"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-[13px] bg-[#FF573B] text-white">
                <School className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-base font-semibold text-[#171719]">
                  Bright<span className="text-[#FF573B]">Path</span>
                </span>
                <span className="block truncate text-xs text-[#667085]">
                  School administration
                </span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpenMobile(false)}
              className="flex size-11 shrink-0 items-center justify-center rounded-[13px] text-[#171719] outline-none transition-colors duration-150 hover:bg-white focus-visible:ring-2 focus-visible:ring-[#3262DF]/40"
              aria-label="Close navigation"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </SidebarHeader>

      <SidebarContent className={isMobile ? "px-3 py-4" : "px-3 py-2"}>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className={isMobile ? "gap-2" : "items-center gap-3"}>
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const active = isActiveRoute(pathname, item.href);

                return (
                  <SidebarMenuItem
                    key={item.href}
                    className={isMobile ? "w-full" : undefined}
                  >
                    <SidebarMenuButton
                      render={
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => {
                            if (isMobile) {
                              setOpenMobile(false);
                            }
                          }}
                        />
                      }
                      isActive={active}
                      tooltip={item.title}
                      className={`${
                        isMobile
                          ? "h-12 w-full justify-start gap-3 rounded-[14px] px-3"
                          : "size-11 justify-center rounded-[14px] p-0"
                      } transition-[transform,background-color,color] duration-150 ${
                        active
                          ? "bg-[#FF573B]! text-white! hover:bg-[#FF573B]! hover:text-white!"
                          : "text-[#171719] hover:bg-white hover:text-[#171719]"
                      }`}
                    >
                      <Icon
                        className={`size-5 ${active ? "text-white" : ""}`}
                        aria-hidden="true"
                      />
                      <span className={isMobile ? "text-sm font-medium" : "sr-only"}>
                        {item.title}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter
        className={
          isMobile
            ? "border-t border-black/10 p-3"
            : "items-center border-t-0 p-3"
        }
      >
        <button
          type="button"
          aria-label="Sign out"
          className={`flex h-11 items-center rounded-[14px] text-[#171719] outline-none transition-colors duration-150 hover:bg-white focus-visible:ring-2 focus-visible:ring-[#FF573B]/40 ${
            isMobile ? "w-full justify-start gap-3 px-3" : "w-11 justify-center"
          }`}
        >
          <LogOut className="size-5" aria-hidden="true" />
          {isMobile && <span className="text-sm font-medium">Sign out</span>}
        </button>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
