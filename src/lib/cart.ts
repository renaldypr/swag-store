import "server-only";

import { cookies } from "next/headers";

import { apiFetch, ApiRequestError } from "./api";
import type { Cart } from "./types";

export const CART_COOKIE = "cart_token";

export async function getCart(): Promise<Cart | null> {
  const token = (await cookies()).get(CART_COOKIE)?.value;
  if (!token) return null;

  try {
    const { body } = await apiFetch<Cart>("/cart", {
      headers: { "x-cart-token": token },
      cache: "no-store",
    });
    return body.data;
  } catch (error) {
    if (isMissingCart(error)) return null;
    throw error;
  }
}

/** True when the API rejected the cart token (expired, unknown or malformed). */
export function isMissingCart(error: unknown): boolean {
  return (
    error instanceof ApiRequestError &&
    (error.status === 404 || error.status === 400 || error.status === 422)
  );
}
