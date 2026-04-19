import Link from "next/link";
import { SiteShell } from "./components/site-shell-v2";
import { homePage } from "./data/site-content";

export default function HomePage() {
  return (
    <SiteShell activePath="/">
      <main className="page-wrap homepage-main">
        <section className="shell hero-grid hero-home">
          <div className="hero-copy">
            <span className="eyebrow-pill">{homePage.hero.eyebrow}</span>
            <h1 className="display-title">
              {homePage.hero.titleTop}
              <span>{homePage.hero.titleAccent}</span>
              {homePage.hero.titleBottom}
            </h1>
            <p className="lead-copy">{homePage.hero.description}</p>
            <div className="action-row">
              <Link href="/contact" className="btn btn-primary">
                Order Online for Delivery
              </Link>
              <Link href="/menu" className="btn btn-secondary">
                Explore the Menu
              </Link>
            </div>
            <div className="hero-highlights" aria-label="Why order from Nico's">
              {homePage.hero.highlights.map((item) => (
                <div key={item.title} className="hero-highlight-item">
                  <span className="hero-highlight-dot" aria-hidden="true" />
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual-card hero-location-stack">
            <div className="location-info-card">
              <h3>Nico&apos;s Halal Pizzeria &amp; Fried Chicken</h3>
              <div className="status-line">
                <span className="status-pill">Open Now</span>
                <strong>Closes at 09:30 pm</strong>
              </div>
              <a
                href="https://www.google.com/maps?q=1038+S+Orange+Ave,+Newark,+NJ+07106"
                className="info-link"
                target="_blank"
                rel="noreferrer"
              >
                <span className="info-icon" aria-hidden="true">
                  &#x1F4CD;
                </span>
                <span>1038 S Orange Ave, Newark, NJ 07106</span>
              </a>
              <a href="tel:9733999494" className="info-link">
                <span className="info-icon" aria-hidden="true">
                  &#x260E;
                </span>
                <span>9733999494</span>
              </a>

              <div className="fulfillment-toggle">
                <button type="button" className="toggle-chip active">
                  Pickup
                </button>
                <button type="button" className="toggle-chip">
                  Delivery
                </button>
              </div>

              <div className="hours-card">
                <h4>Hours of Operation (Take Away)</h4>
                <div className="hours-row">
                  <span>Monday - Friday</span>
                  <strong>11:30 am - 09:30 pm</strong>
                </div>
                <div className="hours-row">
                  <span>Saturday</span>
                  <strong>12:00 pm - 09:00 pm</strong>
                </div>
              </div>

              <div className="location-actions">
                <Link href="/contact" className="btn btn-primary">
                  Order Online
                </Link>
                <Link href="/menu" className="btn btn-outline">
                  View Menu
                </Link>
              </div>
            </div>

            <div className="map-card">
              <div className="map-float-card">
                <strong>1038 S Orange Ave</strong>
                <p>1038 S Orange Ave, Newark, NJ 07106, USA</p>
              </div>
              <div className="map-embed-wrap">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=1038+S+Orange+Ave,+Newark,+NJ+07106"
                  className="map-click-layer"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open Nico's Halal Pizzeria & Fried Chicken in Google Maps"
                />
                <iframe
                  title="Nico Halal Pizzeria and Fried Chicken location"
                  className="map-embed"
                  src="https://maps.google.com/maps?width=100%25&height=100%25&hl=en&q=1038%20S%20Orange%20Ave%2C%20Newark%2C%20NJ%2007106&t=&z=18&ie=UTF8&iwloc=B&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="shell reviews-section">
          <div className="reviews-heading">
            <h2 className="section-title">The Word On The Street</h2>
            <div className="stars">?????</div>
          </div>

          <div className="review-grid">
            {homePage.reviews.map((review) => (
              <article key={review.name} className="review-card">
                <div className="review-head">
                  <img src={review.image} alt={review.name} className="avatar" />
                  <div>
                    <h3>{review.name}</h3>
                    <p>{review.role}</p>
                  </div>
                </div>
                <p className="review-quote">{review.quote}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
