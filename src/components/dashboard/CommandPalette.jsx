'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  BarChart3,
  CornerDownLeft,
  Download,
  LayoutDashboard,
  Moon,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useDashboard } from '@/context/DashboardContext';

export default function CommandPalette() {
  const router = useRouter();
  const {
    commandOpen: open,
    setCommandOpen,
    toggleTheme,
    handleExportCsv,
    handleAddQuickOrder,
    theme,
  } = useDashboard();

  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  const onClose = () => setCommandOpen(false);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIdx(0);
    }
  }, [open]);

  const actions = useMemo(
    () => [
      {
        id: 'nav-overview',
        label: 'Go to Overview',
        group: 'Navigation',
        icon: LayoutDashboard,
        run: () => router.push('/'),
      },
      {
        id: 'nav-analytics',
        label: 'Go to Analytics',
        group: 'Navigation',
        icon: BarChart3,
        run: () => router.push('/analytics'),
      },
      {
        id: 'nav-orders',
        label: 'Go to Orders',
        group: 'Navigation',
        icon: ShoppingBag,
        run: () => router.push('/orders'),
      },
      {
        id: 'nav-customers',
        label: 'Go to Customers',
        group: 'Navigation',
        icon: Users,
        run: () => router.push('/customers'),
      },
      {
        id: 'nav-settings',
        label: 'Go to Settings',
        group: 'Navigation',
        icon: Settings,
        run: () => router.push('/settings'),
      },
      {
        id: 'action-order',
        label: 'Create Quick Sample Order',
        group: 'Quick Actions',
        icon: Plus,
        run: handleAddQuickOrder,
      },
      {
        id: 'action-theme',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        group: 'Quick Actions',
        icon: theme === 'dark' ? Sun : Moon,
        run: toggleTheme,
      },
      {
        id: 'action-export',
        label: 'Export Orders as CSV',
        group: 'Quick Actions',
        icon: Download,
        run: handleExportCsv,
      },
    ],
    [router, theme, toggleTheme, handleExportCsv, handleAddQuickOrder]
  );

  const filtered = useMemo(
    () =>
      actions.filter((a) =>
        a.label.toLowerCase().includes(query.toLowerCase())
      ),
    [actions, query]
  );

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((prev) =>
          filtered.length ? (prev + 1) % filtered.length : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        filtered[activeIdx].run();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIdx]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <Search className="h-4 w-4 text-primary" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or jump to a page..."
            className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs text-muted-foreground">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                  className={cn(
                    'flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition-colors',
                    isSelected
                      ? 'bg-primary/15 text-foreground ring-1 ring-primary/30'
                      : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'flex h-7 w-7 items-center justify-center rounded-lg border',
                        isSelected
                          ? 'border-primary/30 bg-primary/15 text-primary'
                          : 'border-border bg-muted/60 text-muted-foreground'
                      )}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{item.label}</p>
                      <p className="font-mono text-[10px] text-muted-foreground">
                        {item.group}
                      </p>
                    </div>
                  </div>
                  {isSelected && (
                    <CornerDownLeft className="h-3.5 w-3.5 text-primary" />
                  )}
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-muted/30 px-4 py-2 font-mono text-[10px] text-muted-foreground">
          <span>↑↓ Navigate · Enter Execute</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
