"use client";

import { usePathname } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { ROUTE_ACCESS } from "@/lib/route-access";
import type { AuthUser } from "@/types/auth";

export default function RouteGuard({
  user,
  children,
}: {
  user: AuthUser;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const allowedRoles = ROUTE_ACCESS[pathname];

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-muted-foreground">
        <ShieldAlert size={32} />
        <p className="text-sm">You don&apos;t have access to this page.</p>
      </div>
    );
  }

  return <>{children}</>;
}
