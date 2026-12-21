import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { apiFetch, ApiRequestError } from "./api";
import type { Category, Product, Promotion, StockInfo } from "./types";

export async function getFeaturedProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products", "products:featured");

  const { body } = await apiFetch<Product[]>(
    "/products?featured=true&limit=12",
  );
  return body.data;
}

export async function getProducts(limit = 12): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const { body } = await apiFetch<Product[]>(`/products?limit=${limit}`);
  return body.data;
}

export async function getAllProducts(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products");

  const products: Product[] = [];
  let page = 1;
  while (true) {
    const { body } = await apiFetch<Product[]>(
      `/products?limit=100&page=${page}`,
    );
    products.push(...body.data);
    if (!body.meta?.pagination?.hasNextPage) break;
    page++;
  }
  return products;
}

export async function getProduct(idOrSlug: string): Promise<Product | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("products", `product:${idOrSlug}`);

  try {
    const { body } = await apiFetch<Product>(
      `/products/${encodeURIComponent(idOrSlug)}`,
    );
    return body.data;
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) return null;
    throw error;
  }
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("days");
  cacheTag("categories");

  const { body } = await apiFetch<Category[]>("/categories");
  return body.data;
}

export const SEARCH_RESULT_LIMIT = 5;

export async function searchProducts(
  query: string,
  category: string,
): Promise<Product[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("products", "products:search");

  const params = new URLSearchParams({ limit: String(SEARCH_RESULT_LIMIT) });
  if (query) params.set("search", query);
  if (category) params.set("category", category);

  const { body } = await apiFetch<Product[]>(`/products?${params}`);
  return body.data;
}

export async function getStock(idOrSlug: string): Promise<StockInfo> {
  const { body } = await apiFetch<StockInfo>(
    `/products/${encodeURIComponent(idOrSlug)}/stock`,
    { cache: "no-store" },
  );
  return body.data;
}

export async function getActivePromotion(): Promise<Promotion | null> {
  try {
    const { body } = await apiFetch<Promotion>("/promotions", {
      cache: "no-store",
    });
    return body.data.active ? body.data : null;
  } catch {
    return null;
  }
}
