'use client';

import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import {
  Bell,
  CheckCheck,
  Menu,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useDashboard } from '@/context/DashboardContext';

const ROUTE_TITLES = {
  '/': 'Executive Overview',
  '/analytics': 'Traffic & Funnel Analytics',
  '/orders': 'Order Management',
  '/customers': 'Customer Directory',
  '/settings': 'Workspace Settings',
};

export default function Topbar() {
  const pathname = usePathname();
  const {
    theme,
    toggleTheme,
    setMobileMenuOpen,
    setCommandOpen,
    notifications,
    handleMarkAllRead,
  } = useDashboard();

  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentTitle = ROUTE_TITLES[pathname] || 'Dashboard';

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border/75 bg-background/75 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      {/* Left: Mobile menu + Breadcrumb */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="rounded-xl border border-border bg-card p-2 text-muted-foreground hover:text-foreground lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5">
          <span className="hidden text-xs font-medium text-muted-foreground sm:inline">
            NexaPulse
          </span>
          <span className="hidden text-xs text-muted-foreground/40 sm:inline">
            /
          </span>
          <h1 className="font-display text-sm font-bold tracking-tight text-foreground sm:text-base">
            {currentTitle}
          </h1>
          <span className="hidden items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary md:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Prod
          </span>
        </div>
      </div>

      {/* Right: Search, Theme, Notifications, Profile */}
      <div className="flex items-center gap-2">
        {/* Command Palette Trigger */}
        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          className="hidden items-center gap-3 rounded-xl border border-border bg-card/85 px-3 py-1.5 text-xs text-muted-foreground transition-all hover:border-primary/40 hover:text-foreground sm:flex"
        >
          <Search className="h-3.5 w-3.5 text-muted-foreground" />
          <span>Search commands...</span>
          <kbd className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
            Ctrl K
          </kbd>
        </button>

        {/* Mobile search icon */}
        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          className="rounded-xl border border-border bg-card p-2 text-muted-foreground hover:text-foreground sm:hidden"
          aria-label="Search"
        >
          <Search className="h-4 w-4" />
        </button>

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-xl border border-border bg-card p-2 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          aria-label="Toggle theme"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-slate-700" />
          )}
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            className="relative rounded-xl border border-border bg-card p-2 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-primary ring-2 ring-card" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-foreground">
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <span className="rounded-full bg-primary/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-primary">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={handleMarkAllRead}
                    className="flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                  >
                    <CheckCheck className="h-3 w-3" />
                    Mark all read
                  </button>
                )}
              </div>

              <div className="divide-y divide-border/60">
                {notifications.map((item) => (
                  <div
                    key={item.id}
                    className={cn(
                      'px-4 py-3 transition-colors hover:bg-accent/50',
                      item.unread && 'bg-primary/5'
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-semibold text-foreground">
                        {item.title}
                      </p>
                      <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                        {item.time}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile Pill */}
        <div className="ml-1 flex items-center gap-2.5 rounded-xl border border-border bg-card/90 py-1 pl-1.5 pr-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 font-display text-xs font-bold text-white">
            AM
          </div>
          <div className="hidden text-left md:block">
            <p className="text-xs font-semibold leading-none text-foreground">
              Alex Mercer
            </p>
            <p className="mt-0.5 font-mono text-[10px] leading-none text-muted-foreground">
              Executive
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
