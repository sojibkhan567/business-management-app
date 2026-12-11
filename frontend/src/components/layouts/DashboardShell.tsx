"use client";
import DashboardHeader from "@/components/layouts/Topbar";
import Sidebar from "@/components/layouts/Sidebar";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import RouteGuard from "./RouteGuard";

const DashboardShell = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = useState(false);
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/");
      return;
    }

    // Super Admin has no organization; everyone else must belong to an
    // approved one before they can use any real dashboard page. Middleware
    // already checked authentication + role for this route; this covers
    // the org-approval status, which isn't in the JWT.
    if (
      user.role !== "super_admin" &&
      user.organization?.status !== "approved"
    ) {
      router.replace("/pending-approval");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="flex h-screen items-center justify-center text-muted-foreground">
        Loading…
      </div>
    );
  }

  if (user.role !== "super_admin" && user.organization?.status !== "approved") {
    return (
      <div className="flex h-screen items-center justify-center text-muted-foreground">
        Redirecting…
      </div>
    );
  }
  return (
    <div className="flex h-screen overflow-hidden bg-muted/20">
      <Sidebar user={user} open={open} setOpen={setOpen} />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <DashboardHeader setOpen={setOpen} />
        <main className="flex-1 overflow-y-auto">
          <RouteGuard user={user}>{children}</RouteGuard>
        </main>
      </div>
    </div>
  );
};

export default DashboardShell;
