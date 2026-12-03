'use client';

import { useState } from 'react';
import { Check, Moon, Shield, Sparkles, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useDashboard } from '@/context/DashboardContext';

export default function SettingsPage() {
  const { theme, setTheme, showToast } = useDashboard();
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [anomalyDetection, setAnomalyDetection] = useState(true);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <div className="space-y-6 lg:col-span-2">
        {/* Appearance */}
        <div className="surface-card p-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-foreground">
                Interface Theme
              </h2>
              <p className="text-xs text-muted-foreground">
                Switch between Obsidian Dark and Porcelain Light
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              {
                id: 'dark',
                label: 'Obsidian Dark',
                desc: 'High-contrast telemetry surface',
                icon: Moon,
              },
              {
                id: 'light',
                label: 'Porcelain Light',
                desc: 'Crisp daylight executive canvas',
                icon: Sun,
              },
            ].map((opt) => {
              const Icon = opt.icon;
              const active = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setTheme(opt.id);
                    showToast(`Switched to ${opt.label}`);
                  }}
                  className={cn(
                    'flex items-center justify-between rounded-xl border p-4 text-left transition-all',
                    active
                      ? 'border-primary bg-primary/10 ring-1 ring-primary/30'
                      : 'border-border bg-background/60 hover:border-primary/40'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-foreground">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-foreground">
                        {opt.label}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {opt.desc}
                      </p>
                    </div>
                  </div>
                  {active && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Notifications */}
        <div className="surface-card p-5">
          <h2 className="font-display text-sm font-bold text-foreground">
            Telemetry &amp; Alerts
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Configure real-time alerts and automated executive digests
          </p>

          <div className="mt-4 divide-y divide-border/60">
            {[
              {
                label: 'Instant Order Alerts',
                desc: 'Notify when new Enterprise or Pro orders arrive',
                value: emailAlerts,
                toggle: () => setEmailAlerts((v) => !v),
              },
              {
                label: 'Weekly Executive Digest',
                desc: 'Every Monday at 09:00 UTC',
                value: weeklyDigest,
                toggle: () => setWeeklyDigest((v) => !v),
              },
              {
                label: 'Traffic Anomaly Detection',
                desc: 'Alert on sudden conversion or latency spikes',
                value: anomalyDetection,
                toggle: () => setAnomalyDetection((v) => !v),
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between py-3.5"
              >
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    {item.label}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={item.toggle}
                  className={cn(
                    'relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors',
                    item.value ? 'bg-primary' : 'bg-muted'
                  )}
                  aria-pressed={item.value}
                >
                  <span
                    className={cn(
                      'pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform',
                      item.value ? 'translate-x-4' : 'translate-x-0'
                    )}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Security / Workspace Card */}
      <div className="surface-card h-fit p-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
            <Shield className="h-4 w-4" />
          </div>
          <div>
            <h2 className="font-display text-sm font-bold text-foreground">
              Workspace Status
            </h2>
            <p className="text-xs text-muted-foreground">Production Cluster</p>
          </div>
        </div>

        <div className="mt-4 space-y-3 rounded-xl border border-border/80 bg-background/60 p-4 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Framework</span>
            <span className="font-mono font-semibold text-foreground">
              Next.js App Router
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Environment</span>
            <span className="font-mono font-semibold text-emerald-400">
              Production
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">SSL / TLS</span>
            <span className="font-mono font-semibold text-foreground">
              Active (TLS 1.3)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
