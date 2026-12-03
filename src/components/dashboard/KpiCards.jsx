'use client';

import { useId } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  DollarSign,
  ShoppingCart,
  TrendingUp,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const METRIC_META = {
  revenue: {
    icon: DollarSign,
    accent: 'text-violet-400 border-violet-500/25 bg-violet-500/10',
    glow: 'from-violet-500/20',
  },
  users: {
    icon: Users,
    accent: 'text-fuchsia-400 border-fuchsia-500/25 bg-fuchsia-500/10',
    glow: 'from-fuchsia-500/20',
  },
  conversion: {
    icon: TrendingUp,
    accent: 'text-indigo-400 border-indigo-500/25 bg-indigo-500/10',
    glow: 'from-indigo-500/20',
  },
  aov: {
    icon: ShoppingCart,
    accent: 'text-amber-400 border-amber-500/25 bg-amber-500/10',
    glow: 'from-amber-500/20',
  },
};

function Sparkline({ data, isUp }) {
  const gradId = useId();
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 96;
  const height = 36;

  const coords = data.map((val, idx) => {
    const x = (idx / (data.length - 1)) * (width - 6) + 3;
    const y = height - ((val - min) / range) * (height - 10) - 5;
    return { x, y };
  });

  const linePoints = coords
    .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    coords.length > 0
      ? `M ${coords[0].x.toFixed(1)} ${height} ` +
        coords.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ') +
        ` L ${coords[coords.length - 1].x.toFixed(1)} ${height} Z`
      : '';

  const strokeColor = isUp ? '#8b5cf6' : '#f43f5e';
  const last = coords[coords.length - 1];

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.32" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <polyline
        fill="none"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={linePoints}
      />
      {last && (
        <circle
          cx={last.x}
          cy={last.y}
          r="3"
          fill={strokeColor}
          className="drop-shadow-sm"
        />
      )}
    </svg>
  );
}

export default function KpiCards({ kpis }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi) => {
        const meta = METRIC_META[kpi.id] || METRIC_META.revenue;
        const Icon = meta.icon;
        const isUp = kpi.trend === 'up';

        return (
          <div
            key={kpi.id}
            className="surface-card group relative overflow-hidden p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40"
          >
            {/* Subtle corner radial accent */}
            <div
              className={cn(
                'pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br to-transparent opacity-60 blur-2xl transition-opacity group-hover:opacity-100',
                meta.glow
              )}
            />

            <div className="relative flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105',
                    meta.accent
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  {kpi.label}
                </span>
              </div>

              <span
                className={cn(
                  'inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums',
                  isUp
                    ? 'bg-emerald-500/12 text-emerald-400 ring-1 ring-emerald-500/25'
                    : 'bg-rose-500/12 text-rose-400 ring-1 ring-rose-500/25'
                )}
              >
                {isUp ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {kpi.change}
              </span>
            </div>

            <div className="relative mt-4 flex items-end justify-between gap-2">
              <div>
                <p className="font-mono text-2xl font-bold tracking-tight text-foreground tabular-nums">
                  {kpi.value}
                </p>
                <p className="mt-1 text-[11px] text-muted-foreground">
                  {kpi.subtext}
                </p>
              </div>
              <Sparkline data={kpi.sparkline} isUp={isUp} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
