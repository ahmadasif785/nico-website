"use client";

import Link from "next/link";
import { useState } from "react";
import { SiteShell } from "../components/site-shell-v2";
import { useCart } from "../components/cart-provider";

const WHATSAPP_NUMBER = "17329101401";

function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(value);
}

export default function CartPage() {
  const { items, subtotal, totalItems, updateQuantity, removeItem, clearCart } = useCart();
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const deliveryFee = items.length > 0 ? 4 : 0;
  const total = subtotal + deliveryFee;

  const buildOrderMessage = () => {
    const itemLines = items
      .map((item) => {
        const optionLabel = item.label ? ` (${item.label})` : "";
        const lineTotal = Number(item.amount || 0) * item.quantity;

        return `- ${item.itemName}${optionLabel} x${item.quantity} - ${formatCurrency(lineTotal)}`;
      })
      .join("\n");

    return `New Order from Website:

Items:
${itemLines}

Subtotal: ${formatCurrency(subtotal)}
Delivery: ${formatCurrency(deliveryFee)}
Total: ${formatCurrency(total)}

Customer Name: ${customerName}
Phone: ${customerPhone}
Address: ${customerAddress}`;
  };

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) {
      return;
    }

    const encodedMessage = encodeURIComponent(buildOrderMessage());
    const checkoutUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    window.open(checkoutUrl, "_blank");
  };

  return (
    <SiteShell activePath="/cart">
      <main className="page-wrap inner-page">
        <section className="shell page-hero">
          <div>
            <p className="page-kicker">Your Basket</p>
            <h1 className="page-title">
              Cart
              <br />
              Ready.
            </h1>
          </div>
          <div className="filter-row">
            <Link href="/menu" className="filter-chip active">
              Keep Shopping
            </Link>
          </div>
        </section>

        <section className="shell cart-page-grid">
          <article className="order-panel cart-page-list">
            <div className="cart-page-head">
              <div>
                <h2>Basket Items</h2>
                <p className="section-copy">
                  {totalItems > 0
                    ? `${totalItems} item(s) currently in your basket`
                    : "Your basket is empty right now."}
                </p>
              </div>
              {items.length > 0 ? (
                <button type="button" className="btn btn-secondary cart-clear-btn" onClick={clearCart}>
                  Clear Basket
                </button>
              ) : null}
            </div>

            {items.length > 0 ? (
              <div className="cart-page-items">
                {items.map((item) => (
                  <article key={item.key} className="cart-page-item">
                    <div className="cart-page-item-copy">
                      <h3>{item.itemName}</h3>
                      <p>{item.label ? `${item.label} size or option` : "Selected menu item"}</p>
                      <strong>{formatCurrency(Number(item.amount || 0))}</strong>
                    </div>
                    <div className="cart-page-item-actions">
                      <div className="quantity-control">
                        <button type="button" onClick={() => updateQuantity(item.key, item.quantity - 1)}>
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button type="button" onClick={() => updateQuantity(item.key, item.quantity + 1)}>
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="cart-remove-btn"
                        onClick={() => removeItem(item.key)}
                      >
                        Remove
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="cart-empty-state">
                <p>No items added yet. Visit the menu to start your order.</p>
                <Link href="/menu" className="btn btn-primary">
                  Go To Menu
                </Link>
              </div>
            )}
          </article>

          <aside className="cart-panel cart-page-summary">
            <div className="cart-head">
              <h2>Checkout</h2>
              <span>{totalItems} Item</span>
            </div>
            <div className="checkout-customer-fields">
              <label>
                <span>Name</span>
                <input
                  type="text"
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  placeholder="Your full name"
                />
              </label>
              <label>
                <span>Phone</span>
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(event) => setCustomerPhone(event.target.value)}
                  placeholder="Your phone number"
                />
              </label>
              <label>
                <span>Address</span>
                <textarea
                  rows="3"
                  value={customerAddress}
                  onChange={(event) => setCustomerAddress(event.target.value)}
                  placeholder="Delivery address"
                />
              </label>
            </div>
            <div className="cart-totals">
              <div>
                <span>Subtotal</span>
                <strong>{formatCurrency(subtotal)}</strong>
              </div>
              <div>
                <span>Delivery</span>
                <strong>{formatCurrency(deliveryFee)}</strong>
              </div>
              <div className="cart-total">
                <span>Total</span>
                <strong>{formatCurrency(total)}</strong>
              </div>
            </div>
            <button
              type="button"
              className="btn btn-contrast"
              onClick={handleWhatsAppCheckout}
              disabled={items.length === 0}
            >
              Checkout on WhatsApp
            </button>
          </aside>
        </section>
      </main>
    </SiteShell>
  );
}
