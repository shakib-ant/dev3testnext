'use client';

import { ACTIVITY_FEED } from '@/data/dashboardData';
import {
  CreditCard,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const TYPE_META = {
  upgrade: {
    icon: Sparkles,
    color: 'text-emerald-400 bg-emerald-500/12 border-emerald-500/25',
  },
  system: {
    icon: Terminal,
    color: 'text-cyan-400 bg-cyan-500/12 border-cyan-500/25',
  },
  payment: {
    icon: CreditCard,
    color: 'text-amber-400 bg-amber-500/12 border-amber-500/25',
  },
  security: {
    icon: ShieldCheck,
    color: 'text-blue-400 bg-blue-500/12 border-blue-500/25',
  },
  refund: {
    icon: RotateCcw,
    color: 'text-rose-400 bg-rose-500/12 border-rose-500/25',
  },
};

export default function ActivityFeed() {
  return (
    <div className="surface-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-sm font-bold text-foreground">
            Live Activity
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Real-time workspace events
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Live
        </span>
      </div>

      <div className="relative mt-5 space-y-4">
        {/* Timeline connector */}
        <div className="pointer-events-none absolute bottom-4 left-4 top-4 w-px bg-border/80" />

        {ACTIVITY_FEED.map((item) => {
          const meta = TYPE_META[item.type] || TYPE_META.system;
          const Icon = meta.icon;

          return (
            <div key={item.id} className="relative flex items-start gap-3">
              <div
                className={cn(
                  'relative z-10 mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border bg-card',
                  meta.color
                )}
              >
                <Icon className="h-3.5 w-3.5" />
              </div>
              <div className="min-w-0 flex-1 pt-0.5">
                <p className="text-xs leading-relaxed text-foreground">
                  <span className="font-semibold">{item.actor}</span>{' '}
                  <span className="text-muted-foreground">{item.action}</span>
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-muted-foreground/80">
                  {item.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
