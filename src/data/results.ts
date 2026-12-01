/**
 * Ignium Motorsport race results.
 *
 * Plain hand-edited list — no database, no build step. Add a new entry for
 * each race (newest first); either fill in the details directly, or just
 * link out to the team's Instagram recap post.
 *
 * Shape:
 *   {
 *     id: string;            // Any unique string, e.g. "2026-03-glen"
 *     date: string;          // ISO date, e.g. "2026-03-28"
 *     series: string;        // Series/championship name
 *     track: string;         // Track name
 *     finish?: string;       // "P7" or "P7 (P5 in class)" — leave out if no single race finish (optional)
 *     note?: string;         // Short blurb (optional)
 *     instagramUrl?: string; // Link to the Instagram recap post (optional)
 *   }
 */
export type ManualResult = {
  id: string;
  date: string;
  series: string;
  track: string;
  finish?: string;
  note?: string;
  instagramUrl?: string;
};

export const results: ManualResult[] = [
  {
    id: "2026-s4-gt3-gold-sebring",
    date: "2026-11-30",
    series: "GSRC GT3 Gold Series",
    track: "Sebring International Raceway",
    note: "Season finale. Joel Farley sealed 3rd in the championship out of 88 drivers, and Mac Cherry set the 5th-best average race pace of the field.",
  },
  {
    id: "2026-s4-gt4-sebring",
    date: "2026-11-30",
    series: "GSRC GT4 Challenge",
    track: "Sebring International Raceway",
    finish: "P10",
    note: "Joel Farley. Season finale — Joel finishes the championship 6th of 71.",
  },
  {
    id: "2026-s4-sf23-phillip-island",
    date: "2026-11-26",
    series: "GSRC Super Formula SF23",
    track: "Phillip Island Circuit",
    finish: "P5",
    note: "Mic Smith. A clean 50 laps (2 incidents) to round out the season 5th in the championship.",
  },
];
