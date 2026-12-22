import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { CartItemControls } from "@/components/cart-item-controls";
import { getCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "Your cart",
  description: "Review the items in your Vercel Swag Store cart.",
  openGraph: {
    title: "Your cart",
    url: "/cart",
  },
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 md:py-14">
      <h1 className="text-3xl font-semibold tracking-tight">Your cart</h1>
      <Suspense fallback={<CartSkeleton />}>
        <CartContents />
      </Suspense>
    </div>
  );
}

async function CartContents() {
  const cart = await getCart();

  if (!cart || cart.items.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-neutral-300 px-6 py-16 text-center">
        <p className="text-lg font-medium">Your cart is empty</p>
        <p className="mt-1 text-neutral-600">
          Find something you like and add it to your cart.
        </p>
        <Link
          href="/search"
          className="mt-6 inline-block rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white hover:bg-neutral-800"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_280px]">
      <ul className="h-fit divide-y divide-neutral-200 border-y border-neutral-200">
        {cart.items.map((item) => (
          <li key={item.productId} className="flex gap-4 py-5">
            <Link
              href={`/products/${item.product.slug}`}
              className="relative size-24 shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 sm:size-28"
            >
              {item.product.images[0] && (
                <Image
                  src={item.product.images[0]}
                  alt={item.product.name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              )}
            </Link>
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row">
              <div className="space-y-1">
                <Link
                  href={`/products/${item.product.slug}`}
                  className="font-medium hover:underline"
                >
                  {item.product.name}
                </Link>
                <p className="font-mono text-sm text-neutral-500">
                  {formatPrice(item.product.price, item.product.currency)} each
                </p>
                <div className="pt-2">
                  <CartItemControls
                    productId={item.productId}
                    quantity={item.quantity}
                    productName={item.product.name}
                  />
                </div>
              </div>
              <p className="font-mono text-sm font-medium sm:text-right">
                {formatPrice(item.lineTotal, cart.currency)}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <aside className="h-fit rounded-2xl bg-neutral-50 p-6">
        <h2 className="font-semibold">Order summary</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-neutral-600">Items ({cart.totalItems})</dt>
            <dd className="font-mono">
              {formatPrice(cart.subtotal, cart.currency)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-neutral-600">Shipping</dt>
            <dd className="text-neutral-600">Calculated at checkout</dd>
          </div>
          <div className="flex justify-between border-t border-neutral-200 pt-3 text-base font-semibold">
            <dt>Subtotal</dt>
            <dd className="font-mono">
              {formatPrice(cart.subtotal, cart.currency)}
            </dd>
          </div>
        </dl>
        <button
          type="button"
          disabled
          className="mt-6 w-full cursor-not-allowed rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white opacity-50"
        >
          Checkout
        </button>
        <p className="mt-2 text-center text-xs text-neutral-500">
          Checkout is not part of this demo.
        </p>
      </aside>
    </div>
  );
}

function CartSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mt-8 grid gap-8 lg:grid-cols-[1fr_280px]"
    >
      <div className="divide-y divide-neutral-200 border-y border-neutral-200">
        {[0, 1].map((i) => (
          <div key={i} className="flex gap-4 py-5">
            <div className="size-24 animate-pulse rounded-lg bg-neutral-100 sm:size-28" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-1/2 animate-pulse rounded bg-neutral-100" />
              <div className="h-3 w-20 animate-pulse rounded bg-neutral-100" />
              <div className="h-8 w-28 animate-pulse rounded-full bg-neutral-100" />
            </div>
          </div>
        ))}
      </div>
      <div className="h-56 animate-pulse rounded-2xl bg-neutral-100" />
    </div>
  );
}
