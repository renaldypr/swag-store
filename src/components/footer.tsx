import { cacheLife } from "next/cache";
import Link from "next/link";

import { TriangleLogo } from "./icons";

/**
 * With Cache Components, reading the current time during prerender is treated
 * as dynamic. Caching the year lets the footer stay in the static shell; the
 * 'days' profile makes sure it rolls over shortly after New Year.
 */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-neutral-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2">
          <TriangleLogo className="size-4 text-neutral-950" />
          <p>
            &copy; <CurrentYear /> Vercel Swag Store. All rights reserved.
          </p>
        </div>
        <nav className="flex gap-4">
          <Link href="/" className="hover:text-neutral-950">
            Home
          </Link>
          <Link href="/search" className="hover:text-neutral-950">
            Search
          </Link>
          <Link href="/cart" className="hover:text-neutral-950">
            Cart
          </Link>
        </nav>
      </div>
    </footer>
  );
}
