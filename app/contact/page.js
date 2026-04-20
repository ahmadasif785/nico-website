"use client";

import { SiteShell } from "../components/site-shell-v2";
import { contactPage } from "../data/site-content";

export default function ContactPage() {
  return (
    <SiteShell activePath="/contact">
      <main className="page-wrap inner-page">
        <section className="shell contact-page-layout">
          <div className="contact-page-copy">
            <p className="page-kicker">{contactPage.heroKicker}</p>
            <h1 className="page-title contact-page-title">
              Nico&apos;s Halal Pizza
              <em> Made Easy</em>
            </h1>
            <p className="lead-copy contact-page-description">{contactPage.heroDescription}</p>
            <div className="contact-direct contact-direct-compact">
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
          </div>

          <article className="form-panel contact-form-panel">
            <h2>Get In Touch</h2>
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
        </section>
      </main>
    </SiteShell>
  );
}
