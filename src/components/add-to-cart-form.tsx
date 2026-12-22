"use client";

import Link from "next/link";
import { useActionState, useState } from "react";

import { addToCart, type CartActionState } from "@/app/actions/cart";

import { Spinner } from "./icons";

const initialState: CartActionState = { status: "idle" };

export function AddToCartForm({
  productId,
  stock,
}: {
  productId: string;
  stock: number;
}) {
  const [state, formAction, isPending] = useActionState(
    addToCart,
    initialState,
  );
  const [requested, setRequested] = useState(1);

  const outOfStock = stock <= 0;
  const quantity = outOfStock ? 0 : Math.min(Math.max(requested, 1), stock);

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="productId" value={productId} />

      <div>
        <label
          htmlFor="quantity"
          className="mb-2 block text-sm font-medium text-neutral-700"
        >
          Quantity
        </label>
        <div className="inline-flex items-center rounded-full border border-neutral-300">
          <button
            type="button"
            aria-label="Decrease quantity"
            disabled={outOfStock || quantity <= 1}
            onClick={() => setRequested(quantity - 1)}
            className="size-10 rounded-full text-lg text-neutral-700 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:text-neutral-300 disabled:hover:bg-transparent"
          >
            −
          </button>
          <input
            id="quantity"
            name="quantity"
            type="number"
            inputMode="numeric"
            min={outOfStock ? 0 : 1}
            max={stock}
            value={quantity}
            disabled={outOfStock}
            onChange={(e) => setRequested(Number(e.target.value) || 1)}
            className="w-12 bg-transparent text-center font-mono text-sm outline-none disabled:text-neutral-400"
          />
          <button
            type="button"
            aria-label="Increase quantity"
            disabled={outOfStock || quantity >= stock}
            onClick={() => setRequested(quantity + 1)}
            className="size-10 rounded-full text-lg text-neutral-700 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:text-neutral-300 disabled:hover:bg-transparent"
          >
            +
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={outOfStock || isPending}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:bg-neutral-300 sm:w-auto sm:min-w-56"
      >
        {isPending && <Spinner />}
        Add to Cart
      </button>

      <p aria-live="polite" className="min-h-5 text-sm">
        {state.status === "success" && (
          <span className="text-green-700">
            {state.message}{" "}
            <Link href="/cart" className="font-medium underline">
              View cart
            </Link>
          </span>
        )}
        {state.status === "error" && (
          <span className="text-red-600">{state.message}</span>
        )}
      </p>
    </form>
  );
}
