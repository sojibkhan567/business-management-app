"use client";

import { useAuth } from "@/context/AuthContext";
// import SuperAdminDashboard from "@/components/dashboards/super-admin-dashboard";
// import AdminDashboard from "@/components/dashboards/admin-dashboard";
// import ManagerDashboard from "@/components/dashboards/manager-dashboard";
// import EmployeeDashboard from "@/components/dashboards/employee-dashboard";

export default function DashboardPage() {
  const { user } = useAuth();
  if (!user) return null;

  return "Dashboard";

  //   switch (user.role) {
  //     case "super_admin":
  //       return <SuperAdminDashboard />;
  //     case "admin":
  //       return <AdminDashboard user={user} />;
  //     case "manager":
  //       return <ManagerDashboard user={user} />;
  //     case "employee":
  //       return <EmployeeDashboard user={user} />;
  //     default:
  //       return null;
  //   }
}
