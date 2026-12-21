import Image from "next/image";
import Link from "next/link";

import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  preload = false,
}: {
  product: Product;
  preload?: boolean;
}) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex w-full flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950"
    >
      <div className="relative aspect-square overflow-hidden bg-neutral-100">
        {product.images[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            preload={preload}
            sizes="(min-width: 1024px) 33vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3 sm:p-4">
        <h3 className="text-sm font-medium leading-snug text-neutral-900">
          {product.name}
        </h3>
        <p className="shrink-0 font-mono text-xs text-neutral-600 sm:text-sm">
          {formatPrice(product.price, product.currency)}
        </p>
      </div>
    </Link>
  );
}

export function ProductGrid({
  products,
  preloadCount = 0,
}: {
  products: Product[];
  preloadCount?: number;
}) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
      {products.map((product, i) => (
        <li key={product.id} className="flex">
          <ProductCard product={product} preload={i < preloadCount} />
        </li>
      ))}
    </ul>
  );
}

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <ul
      aria-hidden="true"
      className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3"
    >
      {Array.from({ length: count }, (_, i) => (
        <li
          key={i}
          className="overflow-hidden rounded-xl border border-neutral-200"
        >
          <div className="aspect-square animate-pulse bg-neutral-100" />
          <div className="flex justify-between gap-3 p-4">
            <div className="h-4 w-2/3 animate-pulse rounded bg-neutral-100" />
            <div className="h-4 w-12 animate-pulse rounded bg-neutral-100" />
          </div>
        </li>
      ))}
    </ul>
  );
}
