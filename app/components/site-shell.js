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
      { href: "/contact", label: "Locations" }
    ]
  },
  {
    title: "Support",
    links: [
      { href: "/contact", label: "Privacy Policy" },
      { href: "/contact", label: "Terms of Service" },
      { href: "/contact", label: "Nutritional Info" }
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

      <footer className="site-footer">
        <div className="shell footer-grid">
          <div>
            <p className="brand brand-footer">Nico Halal Pizzeria &amp; Fried Chicken</p>
            <p className="footer-copy">
              All heat, no filler. We craft food for the bold.
            </p>
            <div className="footer-socials">
              <span>IG</span>
              <span>X</span>
              <span>YT</span>
            </div>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <p className="footer-heading">{group.title}</p>
              <div className="footer-links">
                {group.links.map((link) => (
                  <Link key={link.label} href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div>
            <p className="footer-heading">Stay in the Heat</p>
            <div className="footer-newsletter">
              <span>Pizza Mail</span>
              <button type="button">Go</button>
            </div>
          </div>
        </div>
        <div className="shell footer-meta">
          <span>© 2026 Sizzle &amp; Slice. All heat. No filler.</span>
          <span>English</span>
        </div>
      </footer>
    </>
  );
}
