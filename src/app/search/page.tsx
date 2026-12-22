import type { Metadata } from "next";
import { Suspense } from "react";

import { ProductGrid, ProductGridSkeleton } from "@/components/product-card";
import { SearchForm, SearchFormSkeleton } from "@/components/search-form";
import {
  getCategories,
  getProducts,
  SEARCH_RESULT_LIMIT,
  searchProducts,
} from "@/lib/products";

export const metadata: Metadata = {
  title: "Search",
  description:
    "Search the full Vercel Swag Store catalog and filter by category.",
  openGraph: {
    title: "Search products",
    description:
      "Search the full Vercel Swag Store catalog and filter by category.",
    url: "/search",
  },
};

type SearchParams = PageProps<"/search">["searchParams"];

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14">
      <h1 className="text-3xl font-semibold tracking-tight">Search</h1>
      <p className="mt-1 text-neutral-600">
        Find something you&apos;ll actually wear, use, or put on your desk.
      </p>

      <Suspense
        fallback={
          <div className="mt-8 space-y-8">
            <SearchFormSkeleton />
            <ProductGridSkeleton />
          </div>
        }
      >
        <Search searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Search({ searchParams }: { searchParams: SearchParams }) {
  const [params, categories] = await Promise.all([
    searchParams,
    getCategories(), // cached
  ]);

  const query = first(params.q).trim().slice(0, 100);
  const requestedCategory = first(params.category);
  const category = categories.some((c) => c.slug === requestedCategory)
    ? requestedCategory
    : "";

  return (
    <div className="mt-8 space-y-8">
      <SearchForm categories={categories} query={query} category={category} />

      <Suspense
        key={`${query}|${category}`}
        fallback={
          <ProductGridSkeleton
            count={query || category ? SEARCH_RESULT_LIMIT : 6}
          />
        }
      >
        <SearchResults
          query={query}
          category={category}
          categoryName={categories.find((c) => c.slug === category)?.name}
        />
      </Suspense>
    </div>
  );
}

async function SearchResults({
  query,
  category,
  categoryName,
}: {
  query: string;
  category: string;
  categoryName?: string;
}) {
  // Default state: nothing searched yet.
  if (!query && !category) {
    const products = await getProducts(12);
    return (
      <section aria-labelledby="results-heading">
        <h2
          id="results-heading"
          className="mb-4 text-sm font-medium text-neutral-500"
        >
          All products
        </h2>
        <ProductGrid products={products} />
      </section>
    );
  }

  const results = await searchProducts(query, category);
  const description = [
    query && `for \u201c${query}\u201d`,
    categoryName && `in ${categoryName}`,
  ]
    .filter(Boolean)
    .join(" ");

  if (results.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-neutral-300 px-6 py-16 text-center">
        <p className="text-lg font-medium">No products found</p>
        <p className="mt-1 text-neutral-600">
          We couldn&apos;t find anything {description}. Try a different search
          or category.
        </p>
      </div>
    );
  }

  return (
    <section aria-labelledby="results-heading">
      <h2
        id="results-heading"
        aria-live="polite"
        className="mb-4 text-sm font-medium text-neutral-500"
      >
        {results.length} {results.length === 1 ? "result" : "results"}{" "}
        {description}
      </h2>
      <ProductGrid products={results} />
    </section>
  );
}

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}
