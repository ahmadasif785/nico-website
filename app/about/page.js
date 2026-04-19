import { SiteShell } from "../components/site-shell-v2";
import { aboutPage } from "../data/site-content";

export default function AboutPage() {
  return (
    <SiteShell activePath="/about">
      <main className="page-wrap inner-page">
        <section className="about-hero">
          <div className="shell about-hero-grid">
            <div>
              <span className="eyebrow-soft">{aboutPage.eyebrow}</span>
              <h1 className="page-title wide-title">
                {aboutPage.heroTitleTop} <em>{aboutPage.heroTitleAccent}</em>
                <br />
                {aboutPage.heroTitleBottom}
              </h1>
              <p className="lead-copy">{aboutPage.story}</p>
            </div>

            <div className="about-collage">
              <img src={aboutPage.heroImages.main} alt="Pizza in oven" className="about-main-image" />
              <img src={aboutPage.heroImages.chef} alt="Chef tossing dough" className="about-float-image" />
            </div>
          </div>
        </section>

        <section className="shell values-grid">
          <article className="value-card value-card-large">
            <h2>{aboutPage.introCardTitle}</h2>
            <p>{aboutPage.introCardText}</p>
            <strong>{aboutPage.introCardStat}</strong>
          </article>
          <article className="value-card value-card-photo">
            <h3>{aboutPage.photoCardTitle}</h3>
          </article>
          {aboutPage.values.map((value, index) => (
            <article key={value.title} className={index === 1 ? "value-card value-card-heat" : "value-card"}>
              <h4>{value.title}</h4>
              <p>{value.description}</p>
            </article>
          ))}
        </section>

        <section className="kitchen-strip">
          <div className="shell kitchen-grid">
            <div className="kitchen-image-wrap">
              <img src={aboutPage.heroImages.kitchen} alt="Kitchen" className="kitchen-image" />
              <div className="status-card">
                <span className="live-dot" />
                <div>
                  <p>{aboutPage.kitchenStatusLabel}</p>
                  <strong>{aboutPage.kitchenStatusValue}</strong>
                </div>
              </div>
            </div>

            <div className="kitchen-copy">
              <h2>
                {aboutPage.kitchenTitleTop}
                <br />
                <span>{aboutPage.kitchenTitleAccent}</span>
              </h2>
              <div className="feature-list">
                {aboutPage.kitchenPoints.map((point) => (
                  <article key={point.title} className="feature-row">
                    <div className="feature-icon">+</div>
                    <div>
                      <h3>{point.title}</h3>
                      <p>{point.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="shell team-section">
          <div className="reviews-heading">
            <h2 className="section-title">
              What We <span>Serve</span>
            </h2>
            <p className="section-copy">A quick look at the menu categories people come back for most.</p>
          </div>
          <div className="team-grid">
            {aboutPage.highlights.map((member) => (
              <article key={member.name} className="team-card">
                <img src={member.image} alt={member.name} className="team-photo" />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
