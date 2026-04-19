"use client";

import { useMemo, useState } from "react";
import { SiteShell } from "../components/site-shell-v2";
import { menuPage } from "../data/site-content";

function formatPriceParts(price) {
  return price
    .split(/•|â€¢/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function splitPriceLabel(part) {
  const match = part.match(/^(.*?)(\$?\d[\d.]*(?:\s*(?:or|-)\s*\$?\d[\d.]*)?)$/);
  if (!match) {
    return { label: part, amount: "" };
  }

  return {
    label: match[1].trim(),
    amount: match[2].replace(/\$/g, "").trim()
  };
}

function cartItemKey(itemName, variantLabel, variantAmount) {
  return `${itemName}__${variantLabel}__${variantAmount}`;
}

export function MenuPageClient() {
  const [selectedOptions, setSelectedOptions] = useState({});
  const [quantities, setQuantities] = useState({});
  const [cart, setCart] = useState([]);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleSelectOption = (itemName, part) => {
    const formatted = splitPriceLabel(part);
    const key = cartItemKey(itemName, formatted.label, formatted.amount);

    setSelectedOptions((current) => ({
      ...current,
      [itemName]: formatted
    }));

    setQuantities((current) => ({
      ...current,
      [key]: current[key] ?? 1
    }));
  };

  const changeQuantity = (itemName, direction) => {
    const selected = selectedOptions[itemName];

    if (!selected) {
      return;
    }

    const key = cartItemKey(itemName, selected.label, selected.amount);

    setQuantities((current) => {
      const nextValue = current[key] ?? 1;
      const updated = direction === "increase" ? nextValue + 1 : Math.max(1, nextValue - 1);

      return {
        ...current,
        [key]: updated
      };
    });
  };

  const addToCart = (itemName) => {
    const selected = selectedOptions[itemName];

    if (!selected) {
      return;
    }

    const key = cartItemKey(itemName, selected.label, selected.amount);
    const quantity = quantities[key] ?? 1;

    setCart((current) => {
      const existing = current.find((item) => item.key === key);

      if (existing) {
        return current.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }

      return [
        ...current,
        {
          key,
          itemName,
          label: selected.label,
          amount: selected.amount,
          quantity
        }
      ];
    });
  };

  return (
    <SiteShell activePath="/menu">
      <main className="page-wrap inner-page">
        <section className="shell page-hero">
          <div>
            <p className="page-kicker">Our Kitchen</p>
            <h1 className="page-title">
              The
              <br />
              Menu.
            </h1>
          </div>
          <div className="filter-row">
            {menuPage.categories.map((category, index) => (
              <a
                key={category.target}
                href={`#${category.target}`}
                className={index === 0 ? "filter-chip active" : "filter-chip"}
              >
                {category.label}
              </a>
            ))}
          </div>
        </section>

        <section className="shell menu-intro">
          <p className="lead-copy menu-intro-copy">{menuPage.intro}</p>
          <div className="menu-notice-list">
            {menuPage.notices.map((notice) => (
              <span key={notice} className="menu-notice-pill">
                {notice}
              </span>
            ))}
          </div>
        </section>

        {totalItems > 0 ? (
          <section className="shell menu-cart-strip">
            <div className="menu-cart-summary">
              <div>
                <p className="menu-cart-label">Cart</p>
                <strong>{totalItems} item(s) added</strong>
              </div>
              <div className="menu-cart-items">
                {cart.slice(0, 4).map((item) => (
                  <span key={item.key} className="menu-cart-pill">
                    {item.quantity}x {item.itemName} {item.label && `(${item.label})`}
                  </span>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {menuPage.sections.map((section) => (
          <section key={section.title} id={section.id} className="shell menu-block menu-anchor-section">
            <div className="lined-heading">
              <h2>{section.title}</h2>
            </div>
            <p className="section-copy menu-section-copy">{section.description}</p>
            <div className="menu-section-panel">
              {section.items.map((item) => {
                const selected = selectedOptions[item.name];
                const quantityKey = selected
                  ? cartItemKey(item.name, selected.label, selected.amount)
                  : null;
                const quantity = quantityKey ? quantities[quantityKey] ?? 1 : 1;

                return (
                  <article key={`${section.title}-${item.name}`} className="menu-line-item interactive-menu-item">
                    <div className="menu-line-copy">
                      <h3>{item.name}</h3>
                      {item.details ? <p>{item.details}</p> : null}
                    </div>

                    <div className="menu-line-prices">
                      {formatPriceParts(item.price).map((part) => {
                        const formatted = splitPriceLabel(part);
                        const isSelected =
                          selected &&
                          selected.label === formatted.label &&
                          selected.amount === formatted.amount;

                        return (
                          <button
                            key={`${item.name}-${part}`}
                            type="button"
                            className={isSelected ? "menu-price-pill is-selected" : "menu-price-pill"}
                            onClick={() => handleSelectOption(item.name, part)}
                          >
                            <span className="menu-price-label">{formatted.label}</span>
                            {formatted.amount ? (
                              <span className="menu-price-value">{formatted.amount}</span>
                            ) : null}
                          </button>
                        );
                      })}
                    </div>

                    {selected ? (
                      <div className="menu-item-actions">
                        <div className="quantity-control">
                          <button type="button" onClick={() => changeQuantity(item.name, "decrease")}>
                            -
                          </button>
                          <span>{quantity}</span>
                          <button type="button" onClick={() => changeQuantity(item.name, "increase")}>
                            +
                          </button>
                        </div>
                        <button type="button" className="btn btn-primary add-cart-btn" onClick={() => addToCart(item.name)}>
                          Add to Cart
                        </button>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </SiteShell>
  );
}
