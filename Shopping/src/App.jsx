import { useState } from "react";

export function ShoppingCartCounter() {
  const UNIT_PRICE = 29.99;
  const [quantity, setQuantity] = useState(1);

  const subtotal = quantity * UNIT_PRICE;
  const hasDiscount = quantity >= 5;
  const discountAmount = hasDiscount ? subtotal * 0.1 : 0;
  const total = subtotal - discountAmount;

  return (
    <div style={{ padding: 20, width: 300 }}>
      <h2>Product Card</h2>

      <p>Unit Price: ${UNIT_PRICE.toFixed(2)}</p>

      <div>
        <button
          onClick={() => setQuantity(q => Math.max(1, q - 1))}
        >
          -
        </button>

        <span style={{ margin: "0 10px" }}>{quantity}</span>

        <button onClick={() => setQuantity(q => q + 1)}>+</button>
      </div>

      {hasDiscount && (
        <p style={{ color: "green" }}>
          🎉 10% Bulk Discount Applied!
        </p>
      )}

      <hr />

      <p>Subtotal: ${subtotal.toFixed(2)}</p>
      {hasDiscount && <p>Discount: -${discountAmount.toFixed(2)}</p>}
      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
}
