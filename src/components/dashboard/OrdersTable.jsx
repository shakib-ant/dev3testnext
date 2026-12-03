'use client';

import { useState } from 'react';
import { ArrowUpDown, Eye, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const STATUS_META = {
  Completed: {
    pill: 'bg-emerald-500/12 text-emerald-400 ring-emerald-500/25',
    dot: 'bg-emerald-400',
  },
  Pending: {
    pill: 'bg-amber-500/12 text-amber-400 ring-amber-500/25',
    dot: 'bg-amber-400',
  },
  Refunded: {
    pill: 'bg-rose-500/12 text-rose-400 ring-rose-500/25',
    dot: 'bg-rose-400',
  },
};

export default function OrdersTable({
  orders,
  onUpdateStatus,
  compact = false,
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortAsc, setSortAsc] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filtered = orders
    .filter((o) => {
      const matchesStatus =
        statusFilter === 'All' || o.status === statusFilter;
      const q = search.toLowerCase();
      const matchesQuery =
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.plan.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    })
    .sort((a, b) => (sortAsc ? a.amount - b.amount : b.amount - a.amount));

  const displayRows = compact ? filtered.slice(0, 5) : filtered;

  return (
    <>
      <div className="surface-card overflow-hidden">
        {/* Header */}
        <div className="flex flex-col gap-3 border-b border-border/80 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-sm font-bold text-foreground">
              Recent Transactions
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Click any order to inspect details or update status
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search orders..."
                className="h-8 w-44 rounded-xl border border-border bg-background/80 pl-8 pr-3 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            </div>

            <div className="inline-flex rounded-xl border border-border bg-muted/60 p-0.5">
              {['All', 'Completed', 'Pending', 'Refunded'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={cn(
                    'rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors',
                    statusFilter === st
                      ? 'bg-card text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-border/80 bg-muted/25 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3">Order</th>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Plan</th>
                <th className="px-5 py-3">
                  <button
                    type="button"
                    onClick={() => setSortAsc((prev) => !prev)}
                    className="inline-flex items-center gap-1 hover:text-foreground"
                  >
                    Amount
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {displayRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-10 text-center text-muted-foreground"
                  >
                    No orders match your filter.
                  </td>
                </tr>
              ) : (
                displayRows.map((order) => {
                  const statusMeta =
                    STATUS_META[order.status] || STATUS_META.Pending;
                  return (
                    <tr
                      key={order.id}
                      onClick={() => setSelectedOrder(order)}
                      className="group cursor-pointer transition-colors hover:bg-accent/45"
                    >
                      <td className="px-5 py-3.5 font-mono font-semibold text-foreground tabular-nums">
                        {order.id}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 font-display text-[11px] font-bold text-primary">
                            {order.customer
                              .split(' ')
                              .map((n) => n[0])
                              .join('')}
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {order.customer}
                            </p>
                            <p className="text-[11px] text-muted-foreground">
                              {order.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-muted-foreground">
                        {order.plan}
                      </td>
                      <td className="px-5 py-3.5 font-mono font-semibold text-foreground tabular-nums">
                        ${order.amount.toLocaleString()}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={cn(
                            'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1',
                            statusMeta.pill
                          )}
                        >
                          <span
                            className={cn('h-1.5 w-1.5 rounded-full', statusMeta.dot)}
                          />
                          {order.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedOrder(order);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-border bg-background/80 px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                        >
                          <Eye className="h-3 w-3" />
                          Inspect
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Inspector Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Order Inspector
                </p>
                <h3 className="font-display text-base font-bold text-foreground">
                  {selectedOrder.id}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-5 text-xs">
              <div className="grid grid-cols-2 gap-3 rounded-xl border border-border/80 bg-background/60 p-3.5">
                <div>
                  <p className="text-[11px] text-muted-foreground">Customer</p>
                  <p className="mt-0.5 font-semibold text-foreground">
                    {selectedOrder.customer}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">Amount</p>
                  <p className="mt-0.5 font-mono font-bold text-foreground tabular-nums">
                    ${selectedOrder.amount.toLocaleString()}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">Plan</p>
                  <p className="mt-0.5 font-medium text-foreground">
                    {selectedOrder.plan}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-muted-foreground">Payment</p>
                  <p className="mt-0.5 font-mono text-foreground">
                    {selectedOrder.payment}
                  </p>
                </div>
              </div>

              <div>
                <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Update Status
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {['Completed', 'Pending', 'Refunded'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        onUpdateStatus(selectedOrder.id, st);
                        setSelectedOrder((prev) => ({ ...prev, status: st }));
                      }}
                      className={cn(
                        'rounded-xl border px-3 py-2 text-xs font-semibold transition-all',
                        selectedOrder.status === st
                          ? 'border-primary bg-primary/15 text-primary'
                          : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                      )}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
