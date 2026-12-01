import { Link } from "react-router-dom";
import { offers, recruitment } from "../data/about";
import { roster } from "../data/roster";

export function AboutPage() {
  const stats = [
    { value: "2020", label: "Racing since" },
    { value: "4", label: "Regions: UK, Europe, North America, Australia" },
    { value: String(roster.length), label: "Drivers" },
    { value: "80+", label: "Cars with team paints" },
  ];

  return (
    <>
      <section className="section compact subpage-hero">
        <div className="page-shell">
          <div className="eyebrow">About Ignium Motorsport</div>
          <h1 className="subpage-title">Take the racing seriously. Not ourselves.</h1>
          <p className="subpage-intro">
            We've been racing on iRacing since 2020. We started as a UK-based team and we're now an international group
            with drivers across the UK, Europe, North America and Australia.
          </p>
        </div>
      </section>

      <section className="section compact">
        <div className="page-shell">
          <div className="stat-strip">
            {stats.map((stat) => (
              <div key={stat.label} className="stat">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section compact">
        <div className="page-shell about-grid">
          <article className="panel subpage-copy">
            <div className="eyebrow">What we race</div>
            <h2>GT3 endurance, first and foremost</h2>
            <p>
              Our main focus is GT3 endurance racing. We field cars in every iRacing Special Event, and we race the
              regular IMSA, VRS Endurance and other weekly team events. We've run prototypes in the past and will again
              when there's enough interest.
            </p>
          </article>

          <article className="panel subpage-copy">
            <div className="eyebrow">League racing</div>
            <h2>Backing drivers in leagues too</h2>
            <p>
              Several of our Australian drivers race GT3 and formula championships in the Gentlemen's Sim Racing Club,
              and we're happy to support members who want to join a league. With enough interest, we'll put Ignium
              entries together and prepare for them as a team.
            </p>
            <Link className="button-ghost" to="/results">
              Season results
            </Link>
          </article>
        </div>
      </section>

      <section className="section compact values-section">
        <div className="page-shell">
          <h2 className="values-title">How we race</h2>
          <div className="value-grid">
            <article className="value-card">
              <div className="value-icon">01</div>
              <div>
                <h3>Competitive, not a second job</h3>
                <p>
                  We're a social team that likes to race competitively. There's no fixed number of hours to commit each
                  week, and no iRating requirement. We care far more about finding people who fit in.
                </p>
              </div>
            </article>

            <article className="value-card">
              <div className="value-icon">02</div>
              <div>
                <h3>Prepared for race day</h3>
                <p>
                  If you've committed to an event, know the track, understand the car and be comfortable with driver
                  changes before the green flag. You don't need 20 hours of practice. It's about respecting the time of
                  everyone else in the car.
                </p>
              </div>
            </article>

            <article className="value-card">
              <div className="value-icon">03</div>
              <div>
                <h3>Mistakes happen</h3>
                <p>
                  We want to finish the races we start and do the best job we can, but we're not professional drivers,
                  and everyone has work, families and other commitments. What matters is how you deal with mistakes.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section compact">
        <div className="page-shell">
          <div className="section-header">
            <h2>What the team offers</h2>
          </div>
          <ul className="offer-list">
            {offers.map((offer) => (
              <li key={offer}>{offer}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section compact" id="roster">
        <div className="page-shell">
          <div className="section-header">
            <h2>The drivers</h2>
          </div>
          <div className="lineup">
            {roster.map((member) => (
              <div key={member.name} className="lineup-item">
                <span>{member.name}</span>
                <span className="muted">
                  {[member.raceNumber ? `#${member.raceNumber}` : null, member.carClass].filter(Boolean).join(" · ")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section compact">
        <div className="page-shell">
          <div className="panel subpage-copy">
            <div className="eyebrow">{recruitment.open ? "Now recruiting" : "Recruitment paused"}</div>
            <h2>Fancy joining us?</h2>
            <p>
              Our drivers range from their 20s to their mid-50s. Age doesn't matter to us; behaviour does. We're looking
              for people who are mature, enjoy a laugh, don't create drama, and are here because they enjoy racing.
            </p>
            <p>
              Applying takes about five minutes: fill in a short form and, if it looks like a good fit, we'll be in
              touch. New drivers join on a trial basis, race a couple of events with us, and become full members if
              it's a good fit for everyone.
            </p>
            {recruitment.open ? null : (
              <p>
                <strong>We're not taking new drivers right now.</strong> Follow us on Instagram and we'll post when
                we open applications again.
              </p>
            )}
            <div className="button-row">
              {recruitment.open && recruitment.formUrl ? (
                <a className="button-primary" href={recruitment.formUrl} target="_blank" rel="noopener noreferrer">
                  Apply to join
                </a>
              ) : (
                <a
                  className="button-primary"
                  href="https://www.instagram.com/ignium_motorsport"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Follow us on Instagram
                </a>
              )}
              <Link className="button-secondary" to="/sponsors">
                Partner with us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
