import { championships } from "../data/championships";
import { results } from "../data/results";

export function ResultsPage() {
  return (
    <>
      <section className="section compact subpage-hero">
        <div className="page-shell">
          <div className="eyebrow">Performance Data</div>
          <h1 className="subpage-title">Results &amp; Championships</h1>
          <p className="subpage-intro">Recent race results and where our drivers finished in each championship.</p>
        </div>
      </section>

      <section className="section compact">
        <div className="page-shell">
          <div className="section-header">
            <h2>Recent Results</h2>
          </div>
          {results.length === 0 ? (
            <div className="empty-state">
              <h3>No Results Yet</h3>
              <p>There are no race results available at the moment.</p>
            </div>
          ) : (
            <div className="news-grid">
              {results.map((result) => (
                <article key={result.id} className="news-card">
                  <div className="news-meta">{result.series}</div>
                  <h3>{result.track}</h3>
                  <p>
                    {new Date(result.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                    {result.finish ? ` · ${result.finish}` : ""}
                  </p>
                  {result.note ? <p>{result.note}</p> : null}
                  {result.instagramUrl ? (
                    <a href={result.instagramUrl} target="_blank" rel="noopener noreferrer">
                      View on Instagram
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section compact">
        <div className="page-shell">
          <div className="section-header">
            <h2>Championship Standings</h2>
          </div>
          <div className="news-grid">
            {championships.map((championship) => (
              <article key={`${championship.name}-${championship.season ?? ""}`} className="news-card">
                {championship.season ? <div className="news-meta">{championship.season}</div> : null}
                <h3>{championship.name}</h3>
                {championship.description ? <p>{championship.description}</p> : null}
                {championship.finishes?.length ? (
                  <div className="lineup standings-list">
                    {championship.finishes.map((finish) => (
                      <div key={finish.driver} className="lineup-item">
                        <span>
                          <strong>P{finish.position}</strong> {finish.driver}
                        </span>
                        <span className="muted">
                          {[finish.of ? `of ${finish.of}` : null, finish.points != null ? `${finish.points} pts` : null]
                            .filter(Boolean)
                            .join(" · ")}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : null}
                {championship.url ? (
                  <a href={championship.url} target="_blank" rel="noopener noreferrer">
                    Learn more
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
