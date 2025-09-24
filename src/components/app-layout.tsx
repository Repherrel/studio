
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarProvider,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { UserNav } from '@/components/user-nav';
import { useAuth } from '@/hooks/use-auth';
import { Bot, Briefcase, LayoutDashboard, User, UserCog } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { Sheet, SheetContent } from './ui/sheet';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useAuth();
  const isMobile = useIsMobile();

  const menuItems = [
    {
      href: '/',
      label: 'Dashboard',
      icon: LayoutDashboard,
      active: pathname === '/',
    },
    {
      href: '/my-profile',
      label: 'My Profile',
      icon: User,
      active: pathname?.startsWith('/my-profile'),
      role: 'seeker',
    },
    {
      href: '/admin',
      label: 'Admin',
      icon: UserCog,
      active: pathname === '/admin',
      role: 'admin',
    },
  ];

  if (pathname === '/login') {
    return <>{children}</>;
  }

  const isDashboard = pathname === '/';
  
  const mainContent = (
    <div className="flex-1 flex flex-col overflow-y-auto">
      <header className="flex h-14 items-center justify-between border-b bg-background/95 px-4 backdrop-blur-sm sm:justify-end">
        <SidebarTrigger className={cn("sm:hidden", isDashboard && "lg:hidden")} />
        <UserNav />
      </header>
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  )

  if (isDashboard) {
     return (
       <SidebarProvider>
          <div className="flex h-screen w-full">
            <Sidebar
              className="border-r"
              collapsible={isMobile ? "offcanvas" : "none"}
              side="left"
            >
              <SidebarHeader className="p-4">
                <Link href="/" className="flex items-center gap-2 font-bold font-headline text-lg">
                    <Bot />
                    <span className="group-data-[collapsible=icon]:hidden">Repherrel</span>
                </Link>
              </SidebarHeader>
              <Separator />
              <SidebarContent className="p-2">
                <SidebarMenu>
                  {menuItems
                    .filter(item => !item.role || item.role === user?.role)
                    .map((item) => (
                      <SidebarMenuItem key={item.href}>
                        <Link href={item.href} passHref>
                            <SidebarMenuButton
                                isActive={item.active}
                                tooltip={{ children: item.label }}
                                className="w-full justify-start"
                                asChild
                            >
                                <span>
                                    <item.icon className="size-4" />
                                    <span className="truncate">{item.label}</span>
                                </span>
                            </SidebarMenuButton>
                        </Link>
                      </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarContent>
              <SidebarFooter className="p-4">
                 <div className="group-data-[collapsible=icon]:hidden">
                    <p className="font-semibold text-sm">Need a referral?</p>
                    <p className="text-xs text-muted-foreground mb-2">Post your profile and get noticed.</p>
                    <Button size="sm" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                        <Link href="/my-profile/edit">
                            <Briefcase className="mr-2 h-4 w-4" />
                            Publish Profile
                        </Link>
                    </Button>
                 </div>
              </SidebarFooter>
            </Sidebar>
            {mainContent}
          </div>
       </SidebarProvider>
     )
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <Sidebar
          className="border-r"
          collapsible="icon"
        >
          <SidebarHeader className="p-4">
            <Link href="/" className="flex items-center gap-2 font-bold font-headline text-lg">
                <Bot />
                <span className="group-data-[collapsible=icon]:hidden">Repherrel</span>
            </Link>
          </SidebarHeader>
          <Separator />
          <SidebarContent className="p-2">
            <SidebarMenu>
              {menuItems
                .filter(item => !item.role || item.role === user?.role)
                .map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <Link href={item.href} passHref>
                        <SidebarMenuButton
                            isActive={item.active}
                            tooltip={{ children: item.label }}
                            className="w-full justify-start"
                            asChild
                        >
                            <span>
                                <item.icon className="size-4" />
                                <span className="truncate">{item.label}</span>
                            </span>
                        </SidebarMenuButton>
                    </Link>
                  </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-4">
             <div className="group-data-[collapsible=icon]:hidden">
                <p className="font-semibold text-sm">Need a referral?</p>
                <p className="text-xs text-muted-foreground mb-2">Post your profile and get noticed.</p>
                <Button size="sm" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                    <Link href="/my-profile/edit">
                        <Briefcase className="mr-2 h-4 w-4" />
                        Publish Profile
                    </Link>
                </Button>
             </div>
          </SidebarFooter>
        </Sidebar>
        {mainContent}
      </div>
    </SidebarProvider>
  );
}
