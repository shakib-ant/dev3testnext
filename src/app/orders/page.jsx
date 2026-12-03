'use client';

import { Download, Plus } from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import OrdersTable from '@/components/dashboard/OrdersTable';

export default function OrdersPage() {
  const {
    orders,
    handleUpdateOrderStatus,
    handleAddQuickOrder,
    handleExportCsv,
  } = useDashboard();

  const totalCount = orders.length;
  const completedCount = orders.filter((o) => o.status === 'Completed').length;
  const pendingCount = orders.filter((o) => o.status === 'Pending').length;
  const refundedCount = orders.filter((o) => o.status === 'Refunded').length;

  const summary = [
    { label: 'Total Orders', value: totalCount, tone: 'text-foreground' },
    { label: 'Completed', value: completedCount, tone: 'text-emerald-400' },
    { label: 'Pending', value: pendingCount, tone: 'text-amber-400' },
    { label: 'Refunded', value: refundedCount, tone: 'text-rose-400' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold text-foreground">
            Order Management
          </h2>
          <p className="text-xs text-muted-foreground">
            Inspect transactions, filter statuses, and manage fulfillment
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card/85 px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={handleAddQuickOrder}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:brightness-110"
          >
            <Plus className="h-3.5 w-3.5" />
            New Order
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {summary.map((item) => (
          <div key={item.label} className="surface-card p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {item.label}
            </p>
            <p
              className={`mt-1.5 font-mono text-2xl font-bold tabular-nums ${item.tone}`}
            >
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <OrdersTable orders={orders} onUpdateStatus={handleUpdateOrderStatus} />
    </div>
  );
}
