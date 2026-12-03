'use client';

import { useState } from 'react';
import { CUSTOMERS } from '@/data/dashboardData';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

const STATUS_META = {
  Active: {
    pill: 'bg-emerald-500/12 text-emerald-400 ring-emerald-500/25',
    dot: 'bg-emerald-400',
  },
  'At Risk': {
    pill: 'bg-amber-500/12 text-amber-400 ring-amber-500/25',
    dot: 'bg-amber-400',
  },
  Churned: {
    pill: 'bg-rose-500/12 text-rose-400 ring-rose-500/25',
    dot: 'bg-rose-400',
  },
};

export default function CustomersPage() {
  const [query, setQuery] = useState('');
  const [tierFilter, setTierFilter] = useState('All');

  const filtered = CUSTOMERS.filter((c) => {
    const matchesTier = tierFilter === 'All' || c.tier === tierFilter;
    const q = query.toLowerCase();
    const matchesQuery =
      c.name.toLowerCase().includes(q) ||
      c.company.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q);
    return matchesTier && matchesQuery;
  });

  return (
    <div className="surface-card overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-border/80 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-sm font-bold text-foreground">
            Customer Accounts
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {CUSTOMERS.length} verified workspace accounts
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-border bg-muted/60 p-0.5">
            {['All', 'Enterprise', 'Pro', 'Team'].map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setTierFilter(tier)}
                className={cn(
                  'rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors',
                  tierFilter === tier
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {tier}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name or company..."
              className="h-9 w-60 rounded-xl border border-border bg-background/80 pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-border/80 bg-muted/25 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              <th className="px-5 py-3">Customer</th>
              <th className="px-5 py-3">Company</th>
              <th className="px-5 py-3">Tier</th>
              <th className="px-5 py-3">Orders</th>
              <th className="px-5 py-3">Lifetime Value</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {filtered.map((c) => {
              const meta = STATUS_META[c.status] || STATUS_META.Active;
              return (
                <tr key={c.id} className="transition-colors hover:bg-accent/45">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 font-display text-[11px] font-bold text-primary">
                        {c.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {c.name}
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {c.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-foreground">{c.company}</td>
                  <td className="px-5 py-3.5">
                    <span className="rounded-lg border border-border bg-muted/60 px-2 py-0.5 font-mono text-[11px] font-medium text-foreground">
                      {c.tier}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-muted-foreground tabular-nums">
                    {c.orders}
                  </td>
                  <td className="px-5 py-3.5 font-mono font-semibold text-foreground tabular-nums">
                    {c.ltv}
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1',
                        meta.pill
                      )}
                    >
                      <span
                        className={cn('h-1.5 w-1.5 rounded-full', meta.dot)}
                      />
                      {c.status}
                    </span>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-5 py-10 text-center text-muted-foreground"
                >
                  No customers match your filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
