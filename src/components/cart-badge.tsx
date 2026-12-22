import Link from "next/link";

import { getCart } from "@/lib/cart";

import { CartIcon } from "./icons";

/** Cart icon link; `count` is null while the per-user count is streaming. */
export function CartLink({ count }: { count: number | null }) {
  const label =
    count === null
      ? "Cart"
      : `Cart, ${count} ${count === 1 ? "item" : "items"}`;

  return (
    <Link
      href="/cart"
      aria-label={label}
      className="relative ml-1 rounded-md p-2 text-neutral-700 hover:bg-neutral-100"
    >
      <CartIcon className="size-5" />
      {count !== null && count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-neutral-950 px-1 font-mono text-[10px] font-semibold text-white">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}

export async function CartBadge() {
  const cart = await getCart();
  return <CartLink count={cart?.totalItems ?? 0} />;
}
