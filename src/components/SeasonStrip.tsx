import { Link } from "react-router-dom";
import { championships } from "../data/championships";

/** Race-status strip under the header: the latest season headline. */
export function SeasonStrip() {
  const headline = championships[0];
  const top = headline?.finishes?.[0];
  if (!headline || !top) return null;

  return (
    <div className="season-strip">
      <div className="season-strip-inner">
        <div className="season-strip-left">
          <span className="chip">{headline.season ? `${headline.season} · Final` : "Latest"}</span>
          <span className="season-strip-series">{headline.name}</span>
          <span className="season-strip-driver">{top.driver}</span>
        </div>
        <Link to="/results" className="season-strip-right" aria-label={`P${top.position} of ${top.of ?? ""} — see all standings`}>
          <span className="season-strip-pos">P{top.position}</span>
          {top.of ? <span className="season-strip-of">/ {top.of}</span> : null}
          <span className="season-strip-arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
