"use client";

import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import NavbarAvatar from "./NavabarAvatar";
import { useAuth } from "@/context/AuthContext";
import { ROLE_MENUS } from "@/lib/roles";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, loading } = useAuth();

  // Empty array for a logged-out visitor — nothing role-specific to show
  // until someone is authenticated. Settings is deliberately excluded from
  // this top nav row — it lives in the NavbarAvatar dropdown instead, same
  // as any account-level action, so the main nav stays focused on the
  // day-to-day modules (Dashboard, Employees, Attendance, etc.).
  const EXCLUDED_ROUTES = [
    "/settings",
    "/activity-log",
    "/finance",
    "/notices",
  ];

  const menu = user
    ? ROLE_MENUS[user.role].filter(
        (item) => !EXCLUDED_ROUTES.includes(item.href),
      )
    : [];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-200 bg-white/80 dark:bg-gray-950/80 backdrop-blur border-b border-transparent">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-2 sm:gap-4">
          {/** Logo */}
          <Link
            className="flex items-center gap-2.5 shrink-0 min-w-0 group"
            href={"/"}
          >
            <div className="w-9 h-9 rounded-xl bg-green-600 flex items-center justify-center text-white font-bold text-base shadow-sm group-hover:bg-green-700 transition-colors">
              হ
            </div>
            <div className="hidden sm:block leading-tight">
              <div className="font-bold text-gray-900 dark:text-white text-sm">
                হিসাব খাতা
              </div>
              <div className="text-[10px] text-gray-400 font-medium tracking-wide">
                HISHAB KHATA
              </div>
            </div>
          </Link>

          {/** Desktop nav — items driven entirely by the logged-in user's role.
              While the initial /auth/me call is in flight, show neutral
              skeleton bars instead of guessing logged-in or logged-out —
              otherwise this would flash the Login/Register state for a
              moment even for someone who turns out to be logged in. */}
          {loading ? (
            <nav
              className="hidden md:flex items-center gap-2 flex-1 justify-center"
              aria-hidden="true"
            >
              {[20, 24, 20, 20, 16].map((w, i) => (
                <div
                  key={i}
                  className="h-8 rounded-lg bg-gray-200 dark:bg-gray-800 animate-pulse"
                  style={{ width: `${w * 4}px` }}
                />
              ))}
            </nav>
          ) : (
            user && (
              <nav className="hidden md:flex items-center gap-0.5 flex-1 justify-center">
                {menu.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/60"
                      href={item.href}
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            )
          )}

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0 min-w-0">
            <ThemeToggle />

            {loading ? (
              <div
                className="h-9 w-9 rounded-full bg-gray-200 dark:bg-gray-800 animate-pulse"
                aria-hidden="true"
              />
            ) : user ? (
              <NavbarAvatar />
            ) : (
              <div className="hidden md:flex items-center gap-1">
                <Link
                  href="/login"
                  className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/60"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-3 py-2 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700 transition-colors"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Always shown below md, logged in or not — otherwise a logged-out
                visitor on a small screen has no way to reach Login at all. */}
            <button
              onClick={() => setIsOpen((prev) => !prev)}
              disabled={loading}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 size-9 md:hidden"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {loading ? (
                <div className="h-5 w-5 rounded bg-gray-200 dark:bg-gray-800 animate-pulse" />
              ) : isOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/** mobile menu — role-based items when logged in, Login/Register when not */}
        {isOpen && !loading && (
          <div className="border-t border-border py-3 space-y-0.5 pb-4 md:hidden">
            {user ? (
              menu.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/60"
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                );
              })
            ) : (
              <div className="flex flex-col gap-2 px-1">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/60"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-center bg-green-600 text-white hover:bg-green-700 transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
