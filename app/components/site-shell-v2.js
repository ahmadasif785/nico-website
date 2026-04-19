import Link from "next/link";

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

export function SiteShell({ activePath, children }) {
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

          <Link href="/contact" className="cta-chip">
            Order Now
          </Link>
        </div>
      </header>

      {children}

      <a
        href="https://wa.me/19733999494"
        className="whatsapp-fab"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Nico Halal Pizzeria and Fried Chicken on WhatsApp"
      >
        WhatsApp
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
              <a href="https://wa.me/19733999494" target="_blank" rel="noreferrer">
                WhatsApp: 9733999494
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
