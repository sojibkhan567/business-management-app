import { useAuth } from "@/context/AuthContext";
import { getInitials, ROLE_LABELS, ROLE_MENUS } from "@/lib/roles";
import { AuthUser } from "@/types/auth";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { LogOut, X } from "lucide-react";

const Sidebar = ({
  user,
  open,
  setOpen,
}: {
  user: AuthUser;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();
  const menu = ROLE_MENUS[user.role];

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r bg-card transition-transform duration-200 md:static md:z-auto md:w-60 md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"} `}
    >
      {/** logo */}
      <div className="flex h-16 items-center justify-between border-b px-4">
        <Link className="flex items-center gap-2.5" href="/dashboard">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-600 text-lg font-bold text-white">
            হ
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold">হিসাব খাতা</p>
            <p className="max-w-32.5 truncate text-[11px] text-muted-foreground">
              {user.role === "super_admin"
                ? "Platform"
                : user.organization?.name || "—"}
            </p>
          </div>
        </Link>
        <button
          onClick={() => setOpen(false)}
          className="rounded-md p-1.5 hover:bg-muted md:hidden"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/** Side bar links */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {menu.map((item, i) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={i}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${active ? "bg-green-600 text-white shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
              href={item.href}
            >
              <Icon className="h-4.5 w-4.5 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      {/** settings section */}
      <div className="space-y-1 border-t p-3">
        <div className="flex items-center gap-3 rounded-lg px-3 py-2">
          <Avatar>
            <AvatarImage src={user.profileImageUrl} alt="shadcn" />
            <AvatarFallback className="bg-green-100 text-green-700 font-semibold">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="truncate text-[11px] text-muted-foreground capitalize">
              {ROLE_LABELS[user.role]}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-red-600"
            aria-label="Logout"
            title="Logout"
          >
            <LogOut className="h-4.5 w-4.5 shrink-0" />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
