'use client';

import Sidebar from '@/components/dashboard/Sidebar';
import Topbar from '@/components/dashboard/Topbar';
import CommandPalette from '@/components/dashboard/CommandPalette';
import { useDashboard } from '@/context/DashboardContext';
import { CheckCircle2 } from 'lucide-react';

export default function DashboardShell({ children }) {
  const { toast } = useDashboard();

  return (
    <div className="flex min-h-screen bg-background bg-telemetry-grid text-foreground">
      <Sidebar />

      <div className="relative flex min-w-0 flex-1 flex-col">
        {/* Ambient top gradient aura */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-primary/10 via-fuchsia-500/[0.04] to-transparent" />

        <Topbar />

        <main className="relative flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      <CommandPalette />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-primary/30 bg-popover/95 px-4 py-2.5 text-xs font-semibold text-foreground shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
          {toast}
        </div>
      )}
    </div>
  );
}
