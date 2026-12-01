import type { ManualResult } from "../data/results";

function splitFinish(finish?: string) {
  if (!finish) return { pos: null as string | null, rest: "" };
  const match = finish.match(/P(\d+)/);
  if (!match) return { pos: null, rest: finish };
  const rest = finish
    .replace(match[0], "")
    .replace(/\s*·\s*·\s*/g, " · ")
    .replace(/^\s*·\s*|\s*·\s*$/g, "")
    .trim();
  return { pos: `P${match[1]}`, rest };
}

export function ResultCard({ result, showNote = false }: { result: ManualResult; showNote?: boolean }) {
  const { pos, rest } = splitFinish(result.finish);
  const date = new Date(`${result.date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="result-card">
      <div className="result-card-top">
        <span className="card-meta">
          {result.series} — {date}
        </span>
        {pos ? <span className="result-card-pos">{pos}</span> : null}
      </div>
      <h3>{result.track}</h3>
      {rest ? <p className="result-card-detail">{rest}</p> : null}
      {showNote && result.note ? <p>{result.note}</p> : null}
      {result.instagramUrl ? (
        <a className="card-link" href={result.instagramUrl} target="_blank" rel="noopener noreferrer">
          Instagram recap
        </a>
      ) : null}
    </article>
  );
}
