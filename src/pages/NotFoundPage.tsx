import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="section compact subpage-hero">
      <div className="page-shell">
        <div className="eyebrow">404</div>
        <h1 className="subpage-title">Off Track</h1>
        <p className="subpage-intro">We couldn't find that page.</p>
        <div className="button-row">
          <Link className="button-primary" to="/">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
