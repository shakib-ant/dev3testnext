'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Activity,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Command,
  LayoutDashboard,
  Radio,
  Settings,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useDashboard } from '@/context/DashboardContext';

const NAV_GROUPS = [
  {
    label: 'Core',
    items: [
      { id: 'overview', href: '/', label: 'Overview', icon: LayoutDashboard },
      {
        id: 'analytics',
        href: '/analytics',
        label: 'Analytics',
        icon: BarChart3,
      },
    ],
  },
  {
    label: 'Management',
    items: [
      { id: 'orders', href: '/orders', label: 'Orders', icon: ShoppingBag },
      {
        id: 'customers',
        href: '/customers',
        label: 'Customers',
        icon: Users,
      },
    ],
  },
  {
    label: 'System',
    items: [
      { id: 'settings', href: '/settings', label: 'Settings', icon: Settings },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const {
    sidebarCollapsed: collapsed,
    setSidebarCollapsed,
    mobileMenuOpen: mobileOpen,
    setMobileMenuOpen,
    pendingCount: pendingOrdersCount,
  } = useDashboard();

  const closeMobile = () => setMobileMenuOpen(false);
  const toggleCollapse = () => setSidebarCollapsed((c) => !c);

  const navContent = (
    <div className="flex h-full flex-col">
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between border-b border-border/70 px-4">
        <Link
          href="/"
          onClick={closeMobile}
          className="flex items-center gap-3 overflow-hidden"
        >
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 text-slate-950 shadow-lg shadow-emerald-500/25">
            <Command className="h-4 w-4 stroke-[2.4]" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-sm font-bold tracking-tight text-foreground">
                  PulseGrid
                </span>
                <span className="rounded-md bg-primary/15 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-primary ring-1 ring-primary/25">
                  Next
                </span>
              </div>
              <span className="text-[11px] font-medium text-muted-foreground">
                Executive Telemetry
              </span>
            </div>
          )}
        </Link>

        {/* Mobile close */}
        <button
          type="button"
          onClick={closeMobile}
          className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Desktop collapse */}
        <button
          type="button"
          onClick={toggleCollapse}
          className="hidden rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:flex"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Grouped Navigation */}
      <div className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="space-y-1">
            {!collapsed && (
              <p className="px-3 pb-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/70">
                {group.label}
              </p>
            )}
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              const badgeValue =
                item.id === 'orders' && pendingOrdersCount > 0
                  ? String(pendingOrdersCount)
                  : null;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={closeMobile}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    'group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all duration-150',
                    isActive
                      ? 'bg-primary/12 text-foreground shadow-sm ring-1 ring-primary/30'
                      : 'text-muted-foreground hover:bg-accent/70 hover:text-foreground',
                    collapsed && 'justify-center px-2'
                  )}
                >
                  {isActive && !collapsed && (
                    <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
                  )}
                  <Icon
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-105',
                      isActive
                        ? 'text-primary'
                        : 'text-muted-foreground group-hover:text-foreground'
                    )}
                  />
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left">{item.label}</span>
                      {badgeValue && (
                        <span className="rounded-full bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-400 ring-1 ring-amber-500/30">
                          {badgeValue}
                        </span>
                      )}
                    </>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Bottom Telemetry Card */}
      <div className="border-t border-border/70 p-3">
        {collapsed ? (
          <div
            className="flex h-10 w-full items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20"
            title="All systems operational · 14ms"
          >
            <Activity className="h-4 w-4 animate-pulse" />
          </div>
        ) : (
          <div className="rounded-xl border border-border/80 bg-gradient-to-br from-primary/10 via-card to-card p-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Radio className="h-3.5 w-3.5 text-primary" />
                <span>Edge Cluster</span>
              </div>
              <span className="rounded-md bg-primary/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-primary">
                14ms
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-muted-foreground">
              99.98% uptime across 12 global nodes.
            </p>
            <div className="mt-2.5 flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              All pipelines healthy
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden shrink-0 border-r border-border/80 bg-card/65 backdrop-blur-xl transition-all duration-200 lg:block',
          collapsed ? 'w-[74px]' : 'w-64'
        )}
      >
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={closeMobile}
          />
          <aside className="relative z-10 h-full w-64 border-r border-border bg-card shadow-2xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}
