import type { Metadata } from "next";
import Link from "next/link";

import { TriangleLogo } from "@/components/icons";
import { ProductGrid } from "@/components/product-card";
import { getFeaturedProducts } from "@/lib/products";
import { Suspense } from "react";
import { PromoBanner, PromoBannerSkeleton } from "@/components/promo-banner";

export const metadata: Metadata = {
  title: { absolute: "Vercel Swag Store — Gear for people who ship" },
  description:
    "Shop featured Vercel swag: tees, hoodies, mugs, desk gear and more, built for developers who ship.",
  openGraph: {
    title: "Vercel Swag Store — Gear for people who ship",
    description:
      "Shop featured Vercel swag: tees, hoodies, mugs, desk gear and more.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Suspense fallback={<PromoBannerSkeleton />}>
        <PromoBanner />
      </Suspense>

      <Hero />

      <FeaturedProducts />
    </>
  );
}

function Hero() {
  return (
    <section className="border-b border-neutral-200">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-neutral-500">
            New season drop
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Gear for people who ship.
          </h1>
          <p className="mt-5 max-w-md text-lg text-pretty text-neutral-600">
            Minimal, well-made swag for developers. Tees, hoodies, desk gear and
            everyday carry, all wearing the triangle.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/search"
              className="rounded-full bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
            >
              Shop all products
            </Link>
            <a
              href="#featured"
              className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium transition-colors hover:bg-neutral-100"
            >
              See featured
            </a>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-4/3 overflow-hidden rounded-2xl bg-neutral-950"
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(255 255 255 / 0.12) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.12) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 size-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 blur-3xl" />
      <TriangleLogo className="absolute left-1/2 top-1/2 w-1/3 -translate-x-1/2 translate-y-[-55%] text-white drop-shadow-[0_0_40px_rgba(255,255,255,0.35)]" />
      <p className="absolute bottom-4 left-4 font-mono text-xs text-neutral-400">
        vercel/swag
      </p>
      <p className="absolute bottom-4 right-4 font-mono text-xs text-neutral-400">
        ▲ ship it
      </p>
    </div>
  );
}

async function FeaturedProducts() {
  const products = await getFeaturedProducts();

  return (
    <section id="featured" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">
            Featured products
          </h2>
          <p className="mt-1 text-neutral-600">
            Staff picks from this season&apos;s collection.
          </p>
        </div>
        <Link
          href="/search"
          className="shrink-0 text-sm font-medium text-neutral-600 hover:text-neutral-950"
        >
          View all →
        </Link>
      </div>
      <ProductGrid products={products} preloadCount={3} />
    </section>
  );
}
