import Link from "next/link";
import React from "react";

const AuthHeader = () => {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-border/40">
      <Link className="flex items-center gap-2" href="/">
        <div className="w-7 h-7 rounded-md bg-green-600 flex items-center justify-center text-white text-xs font-bold">
          হ
        </div>
        <span className="font-bold text-green-600 text-sm">হিসাব খাতা</span>
      </Link>
      <p className="text-xs text-muted-foreground">🇧🇩 Made for Bangladesh</p>
    </header>
  );
};

export default AuthHeader;
