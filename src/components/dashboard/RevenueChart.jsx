'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

function buildSmoothPath(points) {
  if (points.length === 0) return '';
  if (points.length === 1) {
    return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  }

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i === 0 ? i : i - 1];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2 < points.length ? i + 2 : i + 1];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export default function RevenueChart({ series, range }) {
  const [metric, setMetric] = useState('revenue');
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const values = series.map((item) => item[metric]);
  const maxVal = Math.max(...values) * 1.15 || 10;
  const totalVal = values.reduce((acc, v) => acc + v, 0);
  const avgVal = values.length ? Math.round(totalVal / values.length) : 0;
  const peakVal = values.length ? Math.max(...values) : 0;

  const svgWidth = 680;
  const svgHeight = 240;
  const padLeft = 48;
  const padRight = 20;
  const padY = 20;
  const plotW = svgWidth - padLeft - padRight;
  const plotH = svgHeight - padY * 2;

  const points = series.map((item, idx) => {
    const x =
      series.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (series.length - 1)) * plotW;
    const y = padY + plotH - (item[metric] / maxVal) * plotH;
    return { x, y, ...item };
  });

  const linePath = buildSmoothPath(points);
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(
          padY + plotH
        ).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padY + plotH).toFixed(1)} Z`
      : '';

  const formatVal = (val) =>
    metric === 'revenue'
      ? `$${val.toLocaleString()}`
      : `${val.toLocaleString()} orders`;

  const formatCompact = (val) => {
    if (metric === 'revenue') {
      return val >= 1000 ? `$${(val / 1000).toFixed(1)}k` : `$${val}`;
    }
    return String(val);
  };

  const activePoint = hoveredIdx !== null ? points[hoveredIdx] : null;
  const colWidth = series.length > 1 ? plotW / (series.length - 1) : plotW;

  const strokeColor = metric === 'revenue' ? '#8b5cf6' : '#ec4899';

  return (
    <div className="surface-card flex flex-col justify-between p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-sm font-bold text-foreground">
            Performance Trajectory
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {metric === 'revenue' ? 'Gross revenue' : 'Completed order volume'}{' '}
            over {range}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Quick Summary Strip */}
          <div className="hidden items-center gap-4 rounded-xl border border-border/80 bg-background/60 px-3 py-1.5 text-[11px] sm:flex">
            <div>
              <span className="text-muted-foreground">Peak </span>
              <span className="font-mono font-semibold text-foreground tabular-nums">
                {formatCompact(peakVal)}
              </span>
            </div>
            <span className="h-3 w-px bg-border" />
            <div>
              <span className="text-muted-foreground">Avg </span>
              <span className="font-mono font-semibold text-foreground tabular-nums">
                {formatCompact(avgVal)}
              </span>
            </div>
            <span className="h-3 w-px bg-border" />
            <div>
              <span className="text-muted-foreground">Total </span>
              <span className="font-mono font-semibold text-primary tabular-nums">
                {formatCompact(totalVal)}
              </span>
            </div>
          </div>

          <div className="inline-flex rounded-xl border border-border bg-muted/60 p-1">
            {['revenue', 'orders'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMetric(m)}
                className={cn(
                  'rounded-lg px-3 py-1 text-xs font-semibold capitalize transition-all',
                  metric === m
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart Area */}
      <div className="relative mt-5 w-full">
        {activePoint && (
          <div
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-xl border border-primary/35 bg-popover/95 px-3 py-1.5 text-xs shadow-xl backdrop-blur-md"
            style={{
              left: `${(activePoint.x / svgWidth) * 100}%`,
            }}
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {activePoint.label}
            </p>
            <p className="font-mono font-bold text-foreground tabular-nums">
              {formatVal(activePoint[metric])}
            </p>
          </div>
        )}

        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="h-64 w-full overflow-visible"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            <linearGradient id="heroAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.32" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines + Y-axis labels */}
          {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
            const y = padY + plotH * t;
            const val = Math.round(maxVal * (1 - t));
            return (
              <g key={i}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={svgWidth - padRight}
                  y2={y}
                  stroke="hsl(var(--border))"
                  strokeDasharray="4 4"
                  strokeOpacity="0.6"
                />
                <text
                  x={padLeft - 8}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-muted-foreground font-mono text-[10px]"
                >
                  {formatCompact(val)}
                </text>
              </g>
            );
          })}

          {/* Area Fill */}
          <path d={areaPath} fill="url(#heroAreaGrad)" />

          {/* Smooth Line */}
          <path
            d={linePath}
            fill="none"
            stroke={strokeColor}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Crosshair Line */}
          {activePoint && (
            <line
              x1={activePoint.x}
              y1={padY}
              x2={activePoint.x}
              y2={padY + plotH}
              stroke={strokeColor}
              strokeWidth="1.2"
              strokeDasharray="3 3"
              strokeOpacity="0.65"
            />
          )}

          {/* Points & Hover Hitboxes */}
          {points.map((pt, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <g key={pt.label}>
                <rect
                  x={pt.x - colWidth / 2}
                  y={padY}
                  width={colWidth}
                  height={plotH}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 5.5 : 3.2}
                  fill={isHovered ? strokeColor : 'hsl(var(--card))'}
                  stroke={strokeColor}
                  strokeWidth={isHovered ? 2.5 : 2}
                  className="pointer-events-none transition-all duration-150"
                />
              </g>
            );
          })}
        </svg>

        {/* X-Axis Labels */}
        <div
          className="mt-1 flex items-center justify-between text-[11px] font-mono text-muted-foreground"
          style={{
            paddingLeft: `${(padLeft / svgWidth) * 100}%`,
            paddingRight: `${(padRight / svgWidth) * 100}%`,
          }}
        >
          {series.map((item, idx) => (
            <span
              key={item.label}
              className={cn(
                'transition-colors',
                hoveredIdx === idx && 'font-semibold text-foreground'
              )}
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
