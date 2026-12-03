'use client';

import { Download, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { RANGES, useDashboard } from '@/context/DashboardContext';
import KpiCards from '@/components/dashboard/KpiCards';
import RevenueChart from '@/components/dashboard/RevenueChart';
import TrafficChannels from '@/components/dashboard/TrafficChannels';
import OrdersTable from '@/components/dashboard/OrdersTable';
import ActivityFeed from '@/components/dashboard/ActivityFeed';

export default function OverviewPage() {
  const {
    range,
    setRange,
    currentMetrics,
    orders,
    handleUpdateOrderStatus,
    handleAddQuickOrder,
    handleExportCsv,
  } = useDashboard();

  return (
    <>
      {/* Executive Hero Header */}
      <section className="surface-card relative overflow-hidden p-5 sm:p-6">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/18 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-fuchsia-500/12 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              Telemetry Live · {range} Window
            </div>
            <h2 className="mt-2.5 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              Welcome back, Alex Mercer
            </h2>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              Real-time revenue, acquisition velocity, and order health across
              your workspace.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Date Range Selector */}
            <div className="inline-flex rounded-xl border border-border bg-background/80 p-1">
              {RANGES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRange(r)}
                  className={cn(
                    'rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition-all',
                    range === r
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {r}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background/80 px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-accent"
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
      </section>

      {/* KPI Metrics */}
      <KpiCards kpis={currentMetrics.kpis} />

      {/* Charts & Breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart series={currentMetrics.series} range={range} />
        </div>
        <TrafficChannels />
      </div>

      {/* Orders & Activity */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <OrdersTable
            orders={orders}
            onUpdateStatus={handleUpdateOrderStatus}
            compact
          />
        </div>
        <ActivityFeed />
      </div>
    </>
  );
}
