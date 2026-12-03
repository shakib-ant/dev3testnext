'use client';

import { useState } from 'react';
import { TRAFFIC_CHANNELS } from '@/data/dashboardData';
import { cn } from '@/lib/utils';
import { Globe } from 'lucide-react';

export default function TrafficChannels() {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="surface-card flex flex-col justify-between p-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-sm font-bold text-foreground">
            Traffic Channels
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Acquisition breakdown
          </p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
          <Globe className="h-4 w-4" />
        </div>
      </div>

      {/* Stacked Segment Bar */}
      <div className="mt-5 flex h-3 w-full gap-1 overflow-hidden rounded-full bg-muted/80 p-0.5">
        {TRAFFIC_CHANNELS.map((ch) => (
          <div
            key={ch.name}
            style={{ width: `${ch.share}%` }}
            onMouseEnter={() => setHovered(ch.name)}
            onMouseLeave={() => setHovered(null)}
            className={cn(
              'h-full rounded-full transition-all duration-200',
              ch.color,
              hovered && hovered !== ch.name && 'opacity-30'
            )}
            title={`${ch.name}: ${ch.share}%`}
          />
        ))}
      </div>

      {/* Channel List */}
      <div className="mt-5 space-y-2.5">
        {TRAFFIC_CHANNELS.map((ch) => {
          const isActive = hovered === ch.name;
          return (
            <div
              key={ch.name}
              onMouseEnter={() => setHovered(ch.name)}
              onMouseLeave={() => setHovered(null)}
              className={cn(
                'space-y-1.5 rounded-xl px-2.5 py-2 transition-colors',
                isActive ? 'bg-accent/60' : 'hover:bg-accent/30'
              )}
            >
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className={cn('h-2 w-2 rounded-full', ch.color)} />
                  <span className="font-medium text-foreground">{ch.name}</span>
                </div>
                <div className="flex items-center gap-2 font-mono tabular-nums">
                  <span className="text-muted-foreground">{ch.visitors}</span>
                  <span className="rounded-md bg-muted px-1.5 py-0.5 text-[11px] font-semibold text-foreground">
                    {ch.share}%
                  </span>
                </div>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                  style={{ width: `${ch.share}%` }}
                  className={cn(
                    'h-full rounded-full transition-all duration-300',
                    ch.color
                  )}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between rounded-xl border border-border/80 bg-background/60 px-3.5 py-2.5 text-xs text-muted-foreground">
        <span>Total sessions tracked</span>
        <span className="font-mono font-bold text-foreground tabular-nums">
          115,080
        </span>
      </div>
    </div>
  );
}
