import {
  ChevronDown,
  LayoutDashboard,
  LogOutIcon,
  SettingsIcon,
  UserIcon,
} from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { getInitials } from "@/lib/roles";
import { useRouter } from "next/navigation";

const NavbarAvatar = () => {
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
          <Button className="flex items-center gap-2 pl-1 pr-2 py-5 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group">
            <Avatar>
              <AvatarImage src={user?.profileImageUrl} alt={user?.name} />
              <AvatarFallback className="bg-green-100 text-green-700 font-bold">
                {user ? getInitials(user.name) : "D"}
              </AvatarFallback>
            </Avatar>
            <div className="hidden lg:block text-left">
              <p className=" truncate text-xs font-semibold text-gray-900 dark:text-white leading-none">
                {user ? user.name : "Demo"}
              </p>
              <p className="text-[10px] text-gray-400 mt-0.5 leading-none truncate max-w-24">
                {user ? user.email : "example@gamail.com"}
              </p>
            </div>
            <ChevronDown className="hidden sm:block w-3.5 h-3.5 text-gray-400 group-data-[state=open]:rotate-180 transition-transform" />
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
        <DropdownMenuGroup className="pt-2 pb-4 px-3 space-x-1.5 space-y-1">
          <DropdownMenuItem render={<Link href={"/dashboard"} />}>
            <LayoutDashboard />
            Dashboard
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href={"/profile"} />}>
            <UserIcon />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href={"/settings"} />}>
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

export default NavbarAvatar;
