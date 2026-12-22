"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

import type { Category } from "@/lib/types";

import { SearchIcon, Spinner } from "./icons";

const MIN_QUERY_LENGTH = 3;
const DEBOUNCE_MS = 300;

export function SearchForm({
  categories,
  query: urlQuery,
  category: urlCategory,
}: {
  categories: Category[];
  query: string;
  category: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [input, setInput] = useState(urlQuery);
  const [category, setCategory] = useState(urlCategory);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const [lastUrl, setLastUrl] = useState({ urlQuery, urlCategory });
  if (lastUrl.urlQuery !== urlQuery || lastUrl.urlCategory !== urlCategory) {
    setLastUrl({ urlQuery, urlCategory });
    setInput(urlQuery);
    setCategory(urlCategory);
  }

  function navigate(q: string, cat: string, mode: "push" | "replace") {
    clearTimeout(debounceRef.current);
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (cat) params.set("category", cat);
    const href = params.size ? `/search?${params}` : "/search";
    startTransition(() => {
      router[mode](href, { scroll: false });
    });
  }

  // Debounced auto-search
  useEffect(() => {
    const q = input.trim();
    if (q === urlQuery) return;

    if (q === "") {
      navigate("", category, "replace");
      return;
    }
    if (q.length < MIN_QUERY_LENGTH) return;

    debounceRef.current = setTimeout(
      () => navigate(q, category, "replace"),
      DEBOUNCE_MS,
    );
    return () => clearTimeout(debounceRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [input, urlQuery]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    navigate(input.trim(), category, "push");
  }

  function handleCategoryChange(next: string) {
    setCategory(next);
    const q = input.trim();
    navigate(
      q.length >= MIN_QUERY_LENGTH || q === "" ? q : urlQuery,
      next,
      "push",
    );
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <div className="relative flex-1">
        <label htmlFor="search-query" className="sr-only">
          Search products
        </label>
        <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-400" />
        <input
          id="search-query"
          type="search"
          name="q"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search tees, mugs, stickers…"
          autoComplete="off"
          maxLength={100}
          className="h-11 w-full rounded-full border border-neutral-300 bg-white pl-10 pr-10 text-sm outline-none transition-colors placeholder:text-neutral-400 focus:border-neutral-950"
        />
        {isPending && (
          <Spinner className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
        )}
      </div>

      <div className="flex gap-3">
        <label htmlFor="search-category" className="sr-only">
          Category
        </label>
        <select
          id="search-category"
          name="category"
          value={category}
          onChange={(e) => handleCategoryChange(e.target.value)}
          className="h-11 min-w-0 flex-1 rounded-full border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-neutral-950 sm:w-48 sm:flex-none"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="h-11 shrink-0 rounded-full bg-neutral-950 px-5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
        >
          Search
        </button>
      </div>
    </form>
  );
}

export function SearchFormSkeleton() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-3 sm:flex-row">
      <div className="h-11 flex-1 animate-pulse rounded-full bg-neutral-100" />
      <div className="flex gap-3">
        <div className="h-11 flex-1 animate-pulse rounded-full bg-neutral-100 sm:w-48" />
        <div className="h-11 w-24 animate-pulse rounded-full bg-neutral-100" />
      </div>
    </div>
  );
}
