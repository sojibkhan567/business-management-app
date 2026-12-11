import type { Role } from '@/types/auth';

/**
 * Which roles may view each protected route. Shared by:
 * - middleware.ts (Edge runtime) — enforces this BEFORE the page renders,
 *   using the role decoded from the verified access_token JWT.
 * - RouteGuard.tsx (client) — belt-and-suspenders check using the role
 *   from GET /auth/me, so a stale/expired middleware pass still gets caught.
 *
 * Deliberately has no icon/React imports so middleware's Edge bundle stays
 * small — ROLE_MENUS (which does need icons, for rendering the sidebar)
 * lives separately in roles.ts and imports Role from here too.
 */
export const ROUTE_ACCESS: Record<string, Role[]> = {
  '/dashboard': ['super_admin', 'admin', 'manager', 'employee'],
  '/employees': ['admin', 'manager'],
  '/attendance': ['admin', 'manager', 'employee'],
  '/leave': ['admin', 'manager', 'employee'],
  '/payroll': ['admin', 'employee'],
  '/finance': ['admin'],
  '/reports': ['admin', 'manager'],
  '/notices': ['admin'],
  '/activity-log': ['admin', 'super_admin'],
  '/settings': ['admin', 'super_admin'],
  '/organizations': ['super_admin'],
  '/payment-requests': ['manager', 'admin'],
};

// Every path above is considered "protected" for middleware purposes.
export const PROTECTED_PATHS = Object.keys(ROUTE_ACCESS);
