"use client";
import { QuickTour } from "@/components/help/quick-tour";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { SyncStatus } from "@/components/offline/sync-status";
import { useEffect, useState } from "react";
import { LogoutButton } from "@/components/auth/logout-button";
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ArrowLeftRight, ChartNoAxesCombined, Goal, Tags, Settings, ArrowUpRight, Sparkles } from 'lucide-react';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarTrigger, SidebarInset } from '@/components/ui/sidebar';
import { BrandHeader } from '@/components/branding/brand-header';
import { BudgetProvider, useBudget } from '@/hooks/use-budget';

const links = [['/dashboard', 'Overview', LayoutDashboard], ['/expenses', 'Transactions', ArrowLeftRight], ['/savings', 'Savings goals', Goal], ['/reports', 'Reports', ChartNoAxesCombined], ['/categories', 'Categories', Tags]] as const;
// Wider rail than shadcn's 3rem default so the logo mark and 44px nav targets fit comfortably.
const sidebarSize = { '--sidebar-width': '17rem', '--sidebar-width-icon': '4.5rem' } as React.CSSProperties;

function Shell({ children, name, open }: { children: React.ReactNode; name: string; open: boolean }) {
  const route = usePathname();
  const [path, setPath] = useState(route);
  useEffect(() => setPath(['/offline', '/'].includes(window.location.pathname) ? '/dashboard' : window.location.pathname), [route]);
  const { data } = useBudget();
  const display = data?.profile.name || name;
  const initial = display.slice(0, 1).toUpperCase();
  return <SidebarProvider defaultOpen={open} style={sidebarSize}>
    <Sidebar collapsible="icon" className="alloca-sidebar">
      <SidebarHeader className="sidebar-brand">
        <BrandHeader tagline={false} />
        <p className="sidebar-tagline">Give every money a purpose</p>
      </SidebarHeader>
      <SidebarContent>
        <p className="nav-caption">Workspace</p>
        <SidebarMenu className="navigation">
          {links.map(([url, label, Icon]) => <SidebarMenuItem key={url}>
            <SidebarMenuButton asChild isActive={path === url} tooltip={label}>
              <a href={url} aria-current={path === url ? 'page' : undefined}><Icon size={20} aria-hidden="true" /><span>{label}</span></a>
            </SidebarMenuButton>
          </SidebarMenuItem>)}
        </SidebarMenu>
        <div className="sidebar-tip">
          <Sparkles size={20} aria-hidden="true" />
          <h3>Small steps.<br />Bigger possibilities.</h3>
          <p>Your future self will thank you for saving today.</p>
          <a href="/savings">Make a little progress <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </SidebarContent>
      <SidebarFooter className="sidebar-footer">
        <SidebarMenu className="navigation footer-nav">
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={path === '/profile'} tooltip="Profile & settings">
              <a href="/profile" aria-current={path === '/profile' ? 'page' : undefined}><Settings size={20} aria-hidden="true" /><span>Profile & settings</span></a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="user-block">
          <span className="avatar" aria-hidden="true">{initial}</span>
          <span className="user-meta"><strong>{display}</strong><small>Your account</small></span>
          <LogoutButton className="sidebar-logout" />
        </div>
      </SidebarFooter>
    </Sidebar>
    <SidebarInset className="workspace">
      <header className="topbar">
        <div className="topbar-left">
          <SidebarTrigger className="sidebar-toggle" aria-label="Collapse or expand sidebar" title="Toggle sidebar (Ctrl/⌘ + B)" />
          <nav className="crumbs" aria-label="Breadcrumb">
            <span>Workspace</span><span className="slash" aria-hidden="true">/</span>
            <strong aria-current="page">{links.find(l => l[0] === path)?.[1] || 'Profile & settings'}</strong>
          </nav>
        </div>
        <div className="topbar-actions">
          <SyncStatus />
          <ThemeSwitcher compact />
          <a href="/profile" className="top-profile" aria-label="Profile & settings"><span className="avatar small-avatar" aria-hidden="true">{initial}</span></a>
        </div>
      </header>
      <div className="main-content">{children}</div>
      <footer className="app-footer"><span>Alloca · Give every money a purpose</span><span>Made for your everyday journey.</span></footer>
      <QuickTour />
    </SidebarInset>
  </SidebarProvider>;
}

export function AppShell({ children, name, open = true }: { children: React.ReactNode; name: string; open?: boolean }) {
  return <BudgetProvider><Shell name={name} open={open}>{children}</Shell></BudgetProvider>;
}
