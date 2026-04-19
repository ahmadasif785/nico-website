import { SiteShell } from "../components/site-shell-v2";
import { contactPage } from "../data/site-content";

export default function ContactPage() {
  return (
    <SiteShell activePath="/contact">
      <main className="page-wrap inner-page">
        <section className="shell contact-hero">
          <div>
            <p className="page-kicker">{contactPage.heroKicker}</p>
            <h1 className="page-title wide-title">
              {contactPage.heroTitleTop} <em>{contactPage.heroTitleAccent}</em>
              <br />
              {contactPage.heroTitleBottom}
            </h1>
            <p className="lead-copy">{contactPage.heroDescription}</p>
            <div className="contact-hero-points">
              {contactPage.heroPoints.map((point) => (
                <article key={point.title} className="contact-hero-point">
                  <div className="feature-icon">+</div>
                  <div>
                    <h3>{point.title}</h3>
                    <p>{point.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="contact-art">
            <img src={contactPage.heroImage} alt="Pizza for delivery" className="hero-image" />
            <div className="glass-card">
              <div className="heat-icon">✦</div>
              <div>
                <strong>{contactPage.heroBadgeTitle}</strong>
                <p>{contactPage.heroBadgeText}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="shell contact-grid">
          <div className="contact-left">
            <article className="order-panel">
              <h2>Build Your Order</h2>
              <div className="order-list">
                {contactPage.orderItems.map((item) => (
                  <div key={item.name} className="order-row">
                    <img src={item.image} alt={item.name} className="order-thumb" />
                    <div className="order-copy">
                      <div className="price-row">
                        <h3>{item.name}</h3>
                        <strong>{item.price}</strong>
                      </div>
                      <p>{item.description}</p>
                    </div>
                    <button type="button" className={item.active ? "order-toggle active" : "order-toggle"}>
                      {item.active ? "✓" : "+"}
                    </button>
                  </div>
                ))}
              </div>
            </article>

            <article className="form-panel">
              <h2>Get In Touch</h2>
              <div className="contact-direct">
                {contactPage.contactDetails.map((detail) => (
                  <a
                    key={detail.label}
                    href={detail.href}
                    className="contact-direct-item"
                    target={detail.href.startsWith("http") ? "_blank" : undefined}
                    rel={detail.href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    <span>{detail.label}</span>
                    <strong>{detail.value}</strong>
                  </a>
                ))}
              </div>
              <form
                className="contact-form"
                action="mailto:contact@nicoshalalpizzeriafriedchicken.com"
                method="post"
                encType="text/plain"
              >
                <label>
                  <span>Full Name</span>
                  <input type="text" name="Full Name" placeholder="Your full name" />
                </label>
                <label>
                  <span>Email Address</span>
                  <input type="email" name="Email Address" placeholder="your@email.com" />
                </label>
                <label className="full-span">
                  <span>Your Message</span>
                  <textarea
                    rows="5"
                    name="Message"
                    placeholder="Write your order question, catering request, or anything you need from Nico's."
                  />
                </label>
                <div className="full-span">
                  <button type="submit" className="btn btn-primary">
                    Send Message
                  </button>
                </div>
              </form>
            </article>
          </div>

          <aside className="cart-panel">
            <div className="cart-head">
              <h2>Your Cart</h2>
              <span>1 Item</span>
            </div>
            <div className="cart-line">
              <div>
                <strong>1x 3 Piece Fried Chicken</strong>
                <p>Mix style, fresh fried, hot and ready</p>
              </div>
              <span>$7.29</span>
            </div>
            <div className="cart-totals">
              <div>
                <span>Subtotal</span>
                <strong>$7.29</strong>
              </div>
              <div>
                <span>Delivery</span>
                <strong>$4.00</strong>
              </div>
              <div className="cart-total">
                <span>Total</span>
                <strong>$11.29</strong>
              </div>
            </div>
            <button type="button" className="btn btn-contrast">
              Checkout
            </button>
          </aside>
        </section>
      </main>
    </SiteShell>
  );
}
