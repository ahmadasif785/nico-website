"use client";

import Link from "next/link";
import { useCart } from "./cart-provider";

const navLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

const footerGroups = [
  {
    title: "Explore",
    links: [
      { href: "/menu", label: "Menu" },
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact" }
    ]
  },
  {
    title: "Contact",
    links: [
      {
        href: "mailto:contact@nicoshalalpizzeriafriedchicken.com",
        label: "contact@nicoshalalpizzeriafriedchicken.com",
        external: true
      },
      { href: "tel:9733999494", label: "(973) 399-9494", external: true },
      {
        href: "https://www.google.com/maps?q=1038+S+Orange+Ave,+Newark,+NJ+07106",
        label: "1038 S Orange Ave, Newark, NJ 07106",
        external: true
      }
    ]
  }
];

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M19.05 4.91A9.82 9.82 0 0 0 12.03 2C6.62 2 2.2 6.41 2.2 11.83c0 1.74.45 3.43 1.32 4.92L2 22l5.4-1.41a9.86 9.86 0 0 0 4.63 1.18h.01c5.41 0 9.83-4.41 9.83-9.83a9.77 9.77 0 0 0-2.82-7.03Zm-7.02 15.2h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.2.84.86-3.12-.2-.32a8.16 8.16 0 0 1-1.27-4.36c0-4.52 3.68-8.2 8.21-8.2 2.19 0 4.24.85 5.79 2.41a8.14 8.14 0 0 1 2.4 5.79c0 4.52-3.69 8.2-8.1 8.2Zm4.5-6.14c-.25-.13-1.47-.73-1.7-.81-.23-.09-.39-.13-.56.13-.16.25-.64.81-.78.98-.14.16-.28.18-.53.06a6.66 6.66 0 0 1-1.95-1.2 7.4 7.4 0 0 1-1.36-1.7c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.76-1.85-.2-.47-.4-.41-.56-.42h-.48c-.16 0-.43.06-.65.31-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.17 1.7 2.6 4.12 3.64.58.25 1.03.39 1.38.5.58.18 1.1.16 1.51.1.46-.07 1.47-.6 1.68-1.19.21-.59.21-1.1.15-1.2-.06-.1-.23-.16-.48-.29Z"
      />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2Zm10 0c-1.1 0-1.99.9-1.99 2S15.9 22 17 22s2-.9 2-2-.9-2-2-2ZM7.17 14h9.95c.75 0 1.41-.41 1.75-1.03L22.4 6.6A1 1 0 0 0 21.53 5H6.21l-.47-2H2v2h2.03l2.1 8.43-1.02 1.85A1.96 1.96 0 0 0 5 16c0 1.1.9 2 2 2h12v-2H7l1.1-2Z"
      />
    </svg>
  );
}

export function SiteShell({ activePath, children }) {
  const { totalItems, isCartAnimating } = useCart();

  return (
    <>
      <header className="topbar">
        <div className="shell topbar-inner">
          <Link href="/" className="brand">
            Nico Halal Pizzeria &amp; Fried Chicken
          </Link>

          <nav className="main-nav" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={activePath === link.href ? "nav-link is-active" : "nav-link"}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link href="/menu" className="cta-chip">
            Order Now
          </Link>
        </div>
      </header>

      {children}

      <Link
        href="/cart"
        className={isCartAnimating ? "cart-fab is-animating" : "cart-fab"}
        aria-label="Open cart"
      >
        <CartIcon />
        {totalItems > 0 ? <span className="cart-fab-badge">{totalItems}</span> : null}
      </Link>

      <a
        href="https://wa.me/17329101401"
        className="whatsapp-fab"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Nico Halal Pizzeria and Fried Chicken on WhatsApp"
      >
        <WhatsAppIcon />
      </a>

      <footer className="site-footer">
        <div className="shell footer-grid">
          <div>
            <p className="brand brand-footer">Nico Halal Pizzeria &amp; Fried Chicken</p>
            <p className="footer-copy">
              Halal pizza, fried chicken, gyros, platters, and late-night flavor made fresh in Newark.
            </p>
            <div className="footer-socials">
              <a
                href="https://www.facebook.com/people/Nico-Halal-Pizzeria-and-Fried-Chicken/100064292761994/"
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
              <a href="mailto:contact@nicoshalalpizzeriafriedchicken.com">Email</a>
              <a href="tel:9733999494">Call</a>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <p className="footer-heading">{group.title}</p>
              <div className="footer-links">
                {group.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link key={link.label} href={link.href}>
                      {link.label}
                    </Link>
                  )
                )}
              </div>
            </div>
          ))}

          <div>
            <p className="footer-heading">Store Details</p>
            <div className="footer-links">
              <a href="https://wa.me/17329101401" target="_blank" rel="noreferrer">
                WhatsApp: +1 732-910-1401
              </a>
              <span className="footer-static">Monday - Friday: 11:30 am - 09:30 pm</span>
              <span className="footer-static">Saturday: 12:00 pm - 09:00 pm</span>
            </div>
          </div>
        </div>
        <div className="shell footer-meta">
          <span>&copy; 2026 Nico Halal Pizzeria &amp; Fried Chicken. Newark, NJ.</span>
          <span>Halal Pizza | Fried Chicken | Take Away | Delivery</span>
        </div>
      </footer>
    </>
  );
}
