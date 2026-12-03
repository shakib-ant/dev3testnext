'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  RANGE_METRICS,
} from '@/data/dashboardData';

const DashboardContext = createContext(null);

export const RANGES = ['7D', '30D', '90D', '12M'];

export function DashboardProvider({ children }) {
  const [range, setRange] = useState('30D');
  const [theme, setTheme] = useState('dark');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [toast, setToast] = useState(null);

  // Sync light/dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
  }, [theme]);

  // Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 2800);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleUpdateOrderStatus = useCallback(
    (orderId, newStatus) => {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
      showToast(`Order ${orderId} marked as ${newStatus}`);
    },
    [showToast]
  );

  const handleAddQuickOrder = useCallback(() => {
    setOrders((prev) => {
      const nextNum = 9842 + prev.length - INITIAL_ORDERS.length;
      const newOrder = {
        id: `ORD-${nextNum}`,
        customer: 'Zayd Rahman',
        email: 'zayd.r@example.com',
        plan: 'Pro Annual',
        amount: 480,
        status: 'Pending',
        date: '2026-12-03 15:40',
        payment: 'Visa •••• 9921',
      };
      showToast(`Created sample order ${newOrder.id}`);
      return [newOrder, ...prev];
    });
  }, [showToast]);

  const handleExportCsv = useCallback(() => {
    const headers = ['ID', 'Customer', 'Email', 'Plan', 'Amount', 'Status', 'Date'];
    const rows = orders.map((o) => [
      o.id,
      o.customer,
      o.email,
      o.plan,
      o.amount,
      o.status,
      o.date,
    ]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pulsegrid-orders-${range.toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Exported orders CSV');
  }, [orders, range, showToast]);

  const handleMarkAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    showToast('All notifications marked as read');
  }, [showToast]);

  const currentMetrics = RANGE_METRICS[range];
  const pendingCount = useMemo(
    () => orders.filter((o) => o.status === 'Pending').length,
    [orders]
  );

  const value = useMemo(
    () => ({
      range,
      setRange,
      theme,
      setTheme,
      toggleTheme,
      sidebarCollapsed,
      setSidebarCollapsed,
      mobileMenuOpen,
      setMobileMenuOpen,
      commandOpen,
      setCommandOpen,
      orders,
      notifications,
      toast,
      showToast,
      handleUpdateOrderStatus,
      handleAddQuickOrder,
      handleExportCsv,
      handleMarkAllRead,
      currentMetrics,
      pendingCount,
    }),
    [
      range,
      theme,
      toggleTheme,
      sidebarCollapsed,
      mobileMenuOpen,
      commandOpen,
      orders,
      notifications,
      toast,
      showToast,
      handleUpdateOrderStatus,
      handleAddQuickOrder,
      handleExportCsv,
      handleMarkAllRead,
      currentMetrics,
      pendingCount,
    ]
  );

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return ctx;
}
