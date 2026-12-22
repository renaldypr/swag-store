"use client";

import { useActionState } from "react";

import { updateCartItem, type CartActionState } from "@/app/actions/cart";

import { Spinner } from "./icons";

const initialState: CartActionState = { status: "idle" };

export function CartItemControls({
  productId,
  quantity,
  productName,
}: {
  productId: string;
  quantity: number;
  productName: string;
}) {
  const [state, formAction, isPending] = useActionState(
    updateCartItem,
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col items-start gap-2">
      <input type="hidden" name="productId" value={productId} />
      <div className="flex items-center gap-3">
        <div
          className={`inline-flex items-center rounded-full border border-neutral-300 ${isPending ? "opacity-60" : ""}`}
        >
          <button
            type="submit"
            name="quantity"
            value={quantity - 1}
            disabled={isPending}
            aria-label={`Decrease quantity of ${productName}`}
            className="size-8 rounded-full text-neutral-700 hover:bg-neutral-100 disabled:cursor-not-allowed"
          >
            −
          </button>
          <span
            aria-live="polite"
            aria-label={`Quantity ${quantity}`}
            className="flex w-8 justify-center font-mono text-sm"
          >
            {isPending ? <Spinner className="size-3" /> : quantity}
          </span>
          <button
            type="submit"
            name="quantity"
            value={quantity + 1}
            disabled={isPending}
            aria-label={`Increase quantity of ${productName}`}
            className="size-8 rounded-full text-neutral-700 hover:bg-neutral-100 disabled:cursor-not-allowed"
          >
            +
          </button>
        </div>
        <button
          type="submit"
          name="quantity"
          value={0}
          disabled={isPending}
          className="text-sm text-neutral-500 underline-offset-4 hover:text-neutral-950 hover:underline disabled:cursor-not-allowed"
        >
          Remove
        </button>
      </div>
      {state.status === "error" && (
        <p role="alert" className="text-xs text-red-600">
          {state.message}
        </p>
      )}
    </form>
  );
}
