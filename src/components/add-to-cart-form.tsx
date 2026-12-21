"use client";

import { useState } from "react";

type Props = {
  productId: string;
  stock: number;
};

export function AddToCartForm({ productId, stock }: Props) {
  const [quantity, setQuantity] = useState(1);
  const outOfStock = stock <= 0;

  return (
    <form>
      <input type="hidden" name="productId" value={productId} />

      <label htmlFor="quantity">Quantity</label>
      <div>
        <button type="button">−</button>
        <input id="quantity" name="quantity" type="number" />
        <button type="button">+</button>
      </div>

      <button type="submit" disabled={outOfStock}>
        Add to Cart
      </button>
    </form>
  );
}
