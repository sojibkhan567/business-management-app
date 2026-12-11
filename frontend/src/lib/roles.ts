import {
  LayoutDashboard,
  Users,
  Clock,
  CalendarDays,
  DollarSign,
  TrendingUp,
  BarChart2,
  Megaphone,
  History,
  Settings,
  Building2,
  Wallet,
  type LucideIcon,
} from 'lucide-react';
import type { Role } from '@/types/auth';
export { ROUTE_ACCESS } from '@/lib/route-access';

export interface MenuItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

/**
 * Sidebar menu per role. Routes are deliberately SHARED across roles where
 * it makes sense (e.g. /attendance is used by Admin, Manager, and Employee
 * alike) — the page itself adapts its content based on the logged-in
 * user's role once each module's data layer is wired up.
 */
export const ROLE_MENUS: Record<Role, MenuItem[]> = {
  super_admin: [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Organizations', href: '/organizations', icon: Building2 },
    { label: 'Activity Log', href: '/activity-log', icon: History },
    { label: 'Settings', href: '/settings', icon: Settings },
  ],
  admin: [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Employees', href: '/employees', icon: Users },
    { label: 'Attendance', href: '/attendance', icon: Clock },
    { label: 'Leave', href: '/leave', icon: CalendarDays },
    { label: 'Payroll', href: '/payroll', icon: DollarSign },
    { label: 'Finance', href: '/finance', icon: TrendingUp },
    { label: 'Reports', href: '/reports', icon: BarChart2 },
    { label: 'Notices', href: '/notices', icon: Megaphone },
    { label: 'Activity Log', href: '/activity-log', icon: History },
    { label: 'Settings', href: '/settings', icon: Settings },
  ],
  manager: [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'My Team', href: '/employees', icon: Users },
    { label: 'Attendance', href: '/attendance', icon: Clock },
    { label: 'Leave', href: '/leave', icon: CalendarDays },
    { label: 'Payment Requests', href: '/payment-requests', icon: Wallet },
    { label: 'Reports', href: '/reports', icon: BarChart2 },
  ],
  employee: [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { label: 'My Attendance', href: '/attendance', icon: Clock },
    { label: 'My Leave', href: '/leave', icon: CalendarDays },
    { label: 'My Payslips', href: '/payroll', icon: DollarSign },
  ],
};

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: 'Super Admin',
  admin: 'Org Admin',
  manager: 'Manager',
  employee: 'Employee',
};

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}
