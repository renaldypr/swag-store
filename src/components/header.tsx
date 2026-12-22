import Link from "next/link";
import type { ReactNode } from "react";

import { TriangleLogo } from "./icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/search", label: "Search" },
] as const;

export function Header({ cartSlot }: { cartSlot: ReactNode }) {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <TriangleLogo className="size-5" />
          <span className="hidden sm:inline">Vercel Swag Store</span>
          <span className="sm:hidden">Swag</span>
        </Link>

        <nav className="flex items-center gap-1 text-sm sm:gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
            >
              {link.label}
            </Link>
          ))}
          {cartSlot}
        </nav>
      </div>
    </header>
  );
}
