import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { formatPrice } from "@/lib/format";
import { getAllProducts, getProduct, getStock } from "@/lib/products";
import { Product } from "@/lib/types";
import { AddToCartForm } from "@/components/add-to-cart-form";

type Params = PageProps<"/products/[slug]">["params"];

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Product not found" };

  const description = truncate(product.description, 155);
  return {
    title: product.name,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description,
      url: `/products/${product.slug}`,
      images: product.images.map((url) => ({ url, alt: product.name })),
    },
    twitter: {
      title: product.name,
      description,
      images: product.images.slice(0, 1),
    },
  };
}

export default function ProductPage({ params }: PageProps<"/products/[slug]">) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-12">
      <Link
        href="/search"
        className="text-sm text-neutral-500 hover:text-neutral-950"
      >
        ← All products
      </Link>

      <Suspense fallback={<ProductSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>
    </div>
  );
}

async function ProductDetails({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProduct(slug); // cached
  if (!product) notFound();

  return (
    <div className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12">
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
        {product.images[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            preload
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        )}
      </div>

      <div className="flex flex-col">
        <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
          {product.category.replace(/-/g, " ")}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {product.name}
        </h1>
        <p className="mt-3 font-mono text-2xl">
          {formatPrice(product.price, product.currency)}
        </p>
        <p className="mt-6 leading-relaxed text-pretty text-neutral-600">
          {product.description}
        </p>

        <div className="mt-8 border-t border-neutral-200 pt-8">
          <Suspense fallback={<PurchaseSkeleton />}>
            <ProductPurchase product={product} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

async function ProductPurchase({ product }: { product: Product }) {
  const stock = await getStock(product.id); // uncached, real-time

  return (
    <div className="space-y-6">
      <StockIndicator stock={stock.stock} lowStock={stock.lowStock} />
      <AddToCartForm productId={product.id} stock={stock.stock} />
    </div>
  );
}

function StockIndicator({
  stock,
  lowStock,
}: {
  stock: number;
  lowStock: boolean;
}) {
  const [dot, label] =
    stock <= 0
      ? ["bg-red-500", "Out of stock"]
      : lowStock
        ? ["bg-amber-500", `Only ${stock} left — order soon`]
        : ["bg-green-500", `In stock · ${stock} available`];

  return (
    <p className="flex items-center gap-2 text-sm font-medium text-neutral-700">
      <span className={`size-2 rounded-full ${dot}`} aria-hidden="true" />
      {label}
    </p>
  );
}

function PurchaseSkeleton() {
  return (
    <div aria-hidden="true" className="space-y-6">
      <div className="h-5 w-40 animate-pulse rounded bg-neutral-100" />
      <div className="space-y-2">
        <div className="h-4 w-16 animate-pulse rounded bg-neutral-100" />
        <div className="h-10 w-32 animate-pulse rounded-full bg-neutral-100" />
      </div>
      <div className="h-12 w-full animate-pulse rounded-full bg-neutral-100 sm:w-56" />
    </div>
  );
}

function ProductSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="mt-6 grid gap-8 md:grid-cols-2 md:gap-12"
    >
      <div className="aspect-square animate-pulse rounded-2xl bg-neutral-100" />
      <div className="space-y-4">
        <div className="h-3 w-20 animate-pulse rounded bg-neutral-100" />
        <div className="h-9 w-3/4 animate-pulse rounded bg-neutral-100" />
        <div className="h-7 w-24 animate-pulse rounded bg-neutral-100" />
        <div className="h-20 w-full animate-pulse rounded bg-neutral-100" />
      </div>
    </div>
  );
}

function truncate(text: string, max: number) {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`;
}
