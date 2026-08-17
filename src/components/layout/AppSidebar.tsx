"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, LayoutDashboard, LogOut } from "lucide-react";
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

  return (
    <Sidebar collapsible="icon" className="border-r-0 bg-[#F0F2F4]">
      <SidebarHeader className="h-19 p-0" />

      <SidebarContent className="px-3 py-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="items-center gap-3">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const active = isActiveRoute(pathname, item.href);

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={active}
                      tooltip={item.title}
                      className={`size-11 justify-center rounded-[14px] p-0 transition-[transform,background-color,color] duration-150 ${
                        active
                          ? "bg-[#FF573B]! text-white! hover:bg-[#FF573B]! hover:text-white!"
                          : "text-[#171719] hover:bg-white hover:text-[#171719]"
                      }`}
                    >
                      <Icon
                        className={`size-5 ${active ? "text-white" : ""}`}
                        aria-hidden="true"
                      />
                      <span className="sr-only">{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="items-center border-t-0 p-3">
        <button
          type="button"
          aria-label="Sign out"
          className="flex size-11 items-center justify-center rounded-[14px] text-[#171719] outline-none transition-colors duration-150 hover:bg-white focus-visible:ring-2 focus-visible:ring-[#FF573B]/40"
        >
          <LogOut className="size-5" aria-hidden="true" />
        </button>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
