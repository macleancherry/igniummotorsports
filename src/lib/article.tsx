import type { ReactNode } from "react";

/**
 * Turns a stored news body into paragraphs.
 *
 * Older posts were seeded with literal "\n" sequences (SQL doesn't turn
 * "\n" into a newline) and **bold** markers, so both are handled here.
 * A block that is a single "## " line renders as a section heading, and a
 * block of lines starting with "- " renders as a list.
 */
export function renderArticleBody(body: string, keyPrefix: string): ReactNode[] {
  const normalised = body.replace(/\\n/g, "\n").replace(/\r\n/g, "\n").trim();
  if (!normalised) return [];

  return normalised.split(/\n{2,}/).map((block, index) => {
    const key = `${keyPrefix}-${index}`;
    const lines = block.split("\n");
    if (lines.length === 1 && lines[0].startsWith("## ")) {
      return <h2 key={key}>{renderInline(lines[0].slice(3))}</h2>;
    }
    if (lines.every((line) => line.trim().startsWith("- "))) {
      return (
        <ul key={key}>
          {lines.map((line, i) => (
            <li key={i}>{renderInline(line.trim().slice(2))}</li>
          ))}
        </ul>
      );
    }
    return <p key={key}>{renderInline(lines.join(" "))}</p>;
  });
}

function renderInline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? <strong key={i}>{part.slice(2, -2)}</strong> : part
  );
}
