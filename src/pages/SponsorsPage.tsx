import { partnershipOffers } from "../data/partnerships";
import { sponsors } from "../data/sponsors";

const PARTNERSHIP_EMAIL = "partnerships@igniummotorsports.com";
const mailto = `mailto:${PARTNERSHIP_EMAIL}?subject=${encodeURIComponent("Partnership enquiry")}`;

export function SponsorsPage() {
  return (
    <>
      <section className="section compact subpage-hero">
        <div className="page-shell">
          <div className="eyebrow">Our Partners</div>
          <h1 className="subpage-title">Sponsors &amp; Partners</h1>
          <p className="subpage-intro">
            Ignium Motorsport is proud to work with brands across sim racing. Our drivers race GT3 endurance and league championships every week, from the UK to Australia.
          </p>
        </div>
      </section>

      <section className="section compact">
        <div className="page-shell">
          <div className="section-header">
            <h2>Current Partners</h2>
          </div>
          <div className="news-grid">
            {sponsors.map((sponsor) => (
              <article key={sponsor.name} className="news-card">
                {sponsor.logoUrl ? <span className="partner-logo"><img src={sponsor.logoUrl} alt={sponsor.name} /></span> : null}
                <div className="news-meta">{sponsor.tier}</div>
                <h3>{sponsor.name}</h3>
                {sponsor.url ? (
                  <a href={sponsor.url} target="_blank" rel="noopener noreferrer">
                    Visit website
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section compact">
        <div className="page-shell">
          <div className="section-header">
            <h2>Partner With Ignium</h2>
          </div>
          <p style={{ marginTop: 0, marginBottom: 24, maxWidth: 720 }}>
            We work with brands of every size in the sim racing space — from hardware and apparel to setup shops and
            content creators. Here's what a partnership can include:
          </p>
          <div className="news-grid">
            {partnershipOffers.map((offer) => (
              <article key={offer.title} className="news-card">
                <h3>{offer.title}</h3>
                <p>{offer.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section compact">
        <div className="page-shell">
          <img
            src="/assets/sponsor-car.webp"
            alt="Ignium Motorsport car in partner livery"
            loading="lazy"
            style={{ width: "100%", height: "auto", display: "block", borderRadius: 28 }}
          />
          <div className="panel subpage-copy" style={{ marginTop: 24 }}>
            <h2>Let's Talk</h2>
            <p>
              Tell us a little about your brand and what you're looking for, and we'll put together something that
              works for both of us.
            </p>
            <div className="button-row">
              <a className="button-primary" href={mailto}>
                Email {PARTNERSHIP_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
