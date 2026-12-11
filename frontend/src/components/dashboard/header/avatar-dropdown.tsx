"use client";

import { LogOutIcon, SettingsIcon, UserIcon } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/context/AuthContext";
import { getInitials } from "@/lib/roles";
import { useRouter } from "next/navigation";
const AvatarDropdown = () => {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="default" size="icon" className="rounded-full">
            <Avatar>
              <AvatarImage src={user?.profileImageUrl} alt={user?.name} />
              <AvatarFallback className="bg-green-100 text-green-700 font-bold">
                {user?.name ? getInitials(user.name) : "D"}
              </AvatarFallback>
            </Avatar>
          </Button>
        }
      />
      <DropdownMenuContent className="p-0 w-50" align="end">
        <div className="border-b px-4 py-3">
          <p className="text-sm font-semibold">{user ? user.name : "Demo"}</p>
          <p className="text-xs text-gray-500">
            {user ? user.email : "example@gmail.com"}
          </p>
        </div>
        <DropdownMenuGroup className="pt-2 pb-4 px-3 space-x-1.5">
          <DropdownMenuItem>
            <UserIcon />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <SettingsIcon />
            Settings
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onClick={handleLogout}>
            <LogOutIcon />
            Log out
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default AvatarDropdown;
