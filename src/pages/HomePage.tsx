import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getNews, getSocialPosts } from "../lib/api";
import { championships } from "../data/championships";
import { results } from "../data/results";
import type { NewsPost, SocialPost } from "../lib/types";

export function HomePage() {
  const [news, setNews] = useState<NewsPost[]>([]);
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    getNews()
      .then((newsData) => {
        if (!mounted) return;
        setNews(newsData.slice(0, 3));
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err instanceof Error ? err.message : "Failed to load home data.");
      });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;

    getSocialPosts()
      .then((posts) => {
        if (mounted) setSocialPosts(posts);
      })
      .catch(() => {
        // Non-critical section — fail silently, grid just stays empty.
      });

    return () => {
      mounted = false;
    };
  }, []);

  const recentResults = results.slice(0, 3);
  const headline = championships[0];
  const topFinish = headline?.finishes?.[0];

  return (
    <>
      <section className="hero">
        <img className="hero-bg" src="/assets/ignium-hero-car.png" alt="" fetchPriority="high" />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="page-shell hero-content">
          <div className="eyebrow">iRacing Endurance Team</div>
          <h1 className="hero-title">
            <span className="blue">Ignite</span> your passion.
          </h1>
          <p className="hero-subtitle">
            Ignium Motorsport competes on three core values: hard work, dedication, and positivity. We race with
            discipline, integrity, and the drive to excel.
          </p>
          <div className="button-row">
            <Link className="button-primary" to="/results">
              View results
            </Link>
            <Link className="button-secondary" to="/sponsors">
              Partner with us
            </Link>
          </div>
        </div>
      </section>

      {headline ? (
        <section className="season-band" aria-label="Season headline">
          <div className="page-shell season-band-inner">
            {headline.season ? <span className="season-band-label">{headline.season}</span> : null}
            <span className="season-band-series">{headline.name}</span>
            {topFinish ? (
              <span className="season-band-result">
                <b>P{topFinish.position}</b>
                {topFinish.driver}
                {topFinish.of ? ` · of ${topFinish.of}` : ""}
              </span>
            ) : null}
            <Link to="/results">All standings →</Link>
          </div>
        </section>
      ) : null}

      <section className="section compact">
        <div className="page-shell">
          <div className="section-header">
            <h2>Recent results</h2>
            <Link className="button-ghost" to="/results">All results</Link>
          </div>
          <div className="news-grid">
            {recentResults.map((result) => (
              <article key={result.id} className="news-card">
                <div className="news-meta">{result.series}</div>
                <h3>{result.track}</h3>
                <p>{result.finish ?? result.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section compact">
        <div className="page-shell">
          <div className="section-header">
            <h2>Latest news</h2>
            <Link className="button-ghost" to="/news">All news</Link>
          </div>
          <div className="news-grid">
            {news.map((post) => (
              <article key={post.id} className="news-card">
                <div className="news-meta">Ignium Update</div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <Link to={`/news/${post.slug}`}>Read article</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section compact">
        <div className="page-shell">
          <div className="social-grid-heading">
            <h2>Follow the team</h2>
          </div>
          <div className="social-grid">
            {socialPosts.map((post) => (
              <a
                key={post.id}
                className="social-grid-item"
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src={post.imageUrl} alt={post.caption ?? "Ignium Motorsport on Instagram"} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {error ? (
        <section className="section compact">
          <div className="page-shell">
            <div className="empty-state">
              <h3>Data Loading Notice</h3>
              <p>{error}</p>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
