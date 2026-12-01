import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";

export function NotFoundPage() {
  usePageMeta("Page Not Found | Ignium Motorsport", "We couldn't find that page.");

  return (
    <section className="subpage-hero">
      <div className="page-shell">
        <span className="eyebrow">— 404</span>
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
