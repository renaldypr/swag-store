"use server";

import { refresh } from "next/cache";
import { cookies } from "next/headers";

import { apiFetch } from "@/lib/api";
import { CART_COOKIE, isMissingCart } from "@/lib/cart";
import { getStock } from "@/lib/products";
import type { Cart } from "@/lib/types";

export type CartActionState = {
  status: "idle" | "success" | "error";
  message?: string;
};

async function createCart(): Promise<string> {
  const { headers } = await apiFetch<Cart>("/cart/create", { method: "POST" });
  const token = headers.get("x-cart-token");
  if (!token) throw new Error("Cart API did not return a cart token");

  (await cookies()).set(CART_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  return token;
}

async function withCart<T>(run: (token: string) => Promise<T>): Promise<T> {
  const existing = (await cookies()).get(CART_COOKIE)?.value;
  const token = existing ?? (await createCart());
  try {
    return await run(token);
  } catch (error) {
    if (existing && isMissingCart(error)) return run(await createCart());
    throw error;
  }
}

function parseQuantity(value: FormDataEntryValue | null): number | null {
  const n = Number(value);
  return Number.isInteger(n) && n >= 0 ? n : null;
}

export async function addToCart(
  _prev: CartActionState,
  formData: FormData,
): Promise<CartActionState> {
  const productId = String(formData.get("productId") ?? "");
  const quantity = parseQuantity(formData.get("quantity"));

  if (!productId || !quantity) {
    return { status: "error", message: "Please choose a valid quantity." };
  }

  try {
    const stock = await getStock(productId);
    if (!stock.inStock) {
      return { status: "error", message: "Sorry, this item just sold out." };
    }
    if (quantity > stock.stock) {
      return {
        status: "error",
        message: `Only ${stock.stock} left in stock.`,
      };
    }

    await withCart((token) =>
      apiFetch<Cart>("/cart", {
        method: "POST",
        headers: { "x-cart-token": token },
        body: JSON.stringify({ productId, quantity }),
      }),
    );
  } catch (error) {
    console.error("addToCart failed", error);
    return { status: "error", message: "Couldn't add to cart. Try again." };
  }

  refresh();
  const noun = quantity === 1 ? "item" : "items";
  return { status: "success", message: `Added ${quantity} ${noun} to cart.` };
}

export async function updateCartItem(
  _prev: CartActionState,
  formData: FormData,
): Promise<CartActionState> {
  const productId = String(formData.get("productId") ?? "");
  const quantity = parseQuantity(formData.get("quantity"));
  const token = (await cookies()).get(CART_COOKIE)?.value;

  if (!productId || quantity === null || !token) {
    return { status: "error", message: "Invalid cart update." };
  }

  try {
    if (quantity === 0) {
      await apiFetch<Cart>(`/cart/${encodeURIComponent(productId)}`, {
        method: "DELETE",
        headers: { "x-cart-token": token },
      });
    } else {
      const stock = await getStock(productId);
      if (quantity > stock.stock) {
        return {
          status: "error",
          message: stock.inStock
            ? `Only ${stock.stock} left in stock.`
            : "This item is out of stock.",
        };
      }
      await apiFetch<Cart>(`/cart/${encodeURIComponent(productId)}`, {
        method: "PATCH",
        headers: { "x-cart-token": token },
        body: JSON.stringify({ quantity }),
      });
    }
  } catch (error) {
    console.error("updateCartItem failed", error);
    return { status: "error", message: "Couldn't update cart. Try again." };
  }

  refresh();
  return { status: "success" };
}
