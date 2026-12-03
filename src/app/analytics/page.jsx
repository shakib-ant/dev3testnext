'use client';

import { cn } from '@/lib/utils';
import { RANGES, useDashboard } from '@/context/DashboardContext';
import RevenueChart from '@/components/dashboard/RevenueChart';
import TrafficChannels from '@/components/dashboard/TrafficChannels';

const FUNNEL_STEPS = [
  { stage: 'Site Visits', count: '115,080', pct: 100 },
  { stage: 'Product Viewed', count: '68,420', pct: 59 },
  { stage: 'Added to Cart', count: '24,190', pct: 21 },
  { stage: 'Checkout Completed', count: '5,660', pct: 4.9 },
];

export default function AnalyticsPage() {
  const { range, setRange, currentMetrics } = useDashboard();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold text-foreground">
            Traffic &amp; Funnel Analytics
          </h2>
          <p className="text-xs text-muted-foreground">
            Deep-dive into acquisition channels and checkout conversion
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-border bg-card/80 p-1">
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
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart series={currentMetrics.series} range={range} />
        </div>
        <TrafficChannels />
      </div>

      <div className="surface-card p-5">
        <h3 className="font-display text-sm font-bold text-foreground">
          Conversion Funnel
        </h3>
        <p className="mt-0.5 text-xs text-muted-foreground">
          End-to-end user journey drop-off analysis
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FUNNEL_STEPS.map((step, i) => (
            <div
              key={step.stage}
              className="rounded-xl border border-border/80 bg-background/60 p-4 transition-colors hover:border-primary/40"
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                <span>STEP 0{i + 1}</span>
                <span className="rounded-md bg-primary/10 px-1.5 py-0.5 font-semibold text-primary tabular-nums">
                  {step.pct}%
                </span>
              </div>
              <p className="mt-2.5 font-mono text-2xl font-bold text-foreground tabular-nums">
                {step.count}
              </p>
              <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                {step.stage}
              </p>
              <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  style={{ width: `${step.pct}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
