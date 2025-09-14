"use client";

import Link from "next/link";
import ThemeToggle from "./theme-toggle";

export default function Navbar() {
  return (
    <div className="sticky top-0 z-40 border-b border-border bg-nav-bg text-nav-fg">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold hover:text-accent">
          Eden • AI Projects
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/" className="underline-offset-4 hover:underline hover:text-accent">
            Home
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
