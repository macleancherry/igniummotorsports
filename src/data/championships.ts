/**
 * Championships Ignium Motorsport drivers compete in, with each team
 * driver's championship finish.
 *
 * Plain hand-edited list — no database, no build step. Entries are ordered
 * by the team's best finish; the first entry is the site-wide headline
 * (the blue strip under the header).
 *
 * Source: Gridrep. Where GSRC publishes official standings (SeriesChief),
 * those are used — best-N-rounds drop rule and stewards' penalties applied.
 *
 * Shape:
 *   {
 *     name: string;           // Series/league name
 *     season?: string;        // e.g. "2026 Season 4"
 *     description?: string;   // One line about it (optional)
 *     url?: string;           // Link to the series' own site/standings (optional)
 *     finishes?: {            // Team drivers' final championship positions (optional)
 *       driver: string;
 *       position: number;     // 3 = P3
 *       of?: number;          // Field size, e.g. 88
 *       points?: number;
 *     }[];
 *   }
 */
export type ChampionshipFinish = {
  driver: string;
  position: number;
  of?: number;
  points?: number;
};

export type Championship = {
  name: string;
  season?: string;
  description?: string;
  url?: string;
  finishes?: ChampionshipFinish[];
};

const GSRC_SEASON_4 = "2026 Season 4";
const OFFICIAL = "Official GSRC standings: best 8 of 10 rounds, stewards' penalties applied.";

export const championships: Championship[] = [
  {
    name: "GSRC Super Formula SF23",
    season: GSRC_SEASON_4,
    description: "Open-wheel Super Formula championship in the SF23.",
    finishes: [
      { driver: "Mic Smith", position: 5, of: 53, points: 750 },
      { driver: "Joel Farley", position: 14, of: 53, points: 428 },
    ],
  },
  {
    name: "GSRC GT3 Platinum Series",
    season: GSRC_SEASON_4,
    description: `GSRC's top GT3 split, 10 rounds from Road Atlanta to Sebring. ${OFFICIAL}`,
    finishes: [
      { driver: "BF Young", position: 6, of: 58, points: 647 },
      { driver: "Eli Donaldson", position: 13, of: 58, points: 426 },
    ],
  },
  {
    name: "GSRC NASCAR Cup Series",
    season: GSRC_SEASON_4,
    description: "GSRC's NASCAR Cup championship. Official GSRC standings: best 7 of 9 rounds, stewards' penalties applied.",
    finishes: [{ driver: "Joel Farley", position: 7, of: 65, points: 551 }],
  },
  {
    name: "GSRC GT3 Gold Series",
    season: GSRC_SEASON_4,
    description: `GSRC's GT3 Gold split, 10 rounds from Road Atlanta to Sebring. ${OFFICIAL}`,
    finishes: [
      { driver: "Joel Farley", position: 9, of: 47, points: 648 },
      { driver: "Mic Smith", position: 11, of: 47, points: 611 },
      { driver: "Mac Cherry", position: 12, of: 47, points: 610 },
    ],
  },
  {
    name: "GSRC GT4 Challenge",
    season: GSRC_SEASON_4,
    description: `GSRC's GT4 championship, run on the same 10-round calendar as GT3. ${OFFICIAL}`,
    finishes: [
      { driver: "Joel Farley", position: 10, of: 65, points: 616 },
      { driver: "Eli Donaldson", position: 38, of: 65, points: 93 },
    ],
  },
  {
    name: "GSRC Formula 4",
    season: GSRC_SEASON_4,
    description: "GSRC's Formula 4 junior open-wheel championship.",
    finishes: [
      { driver: "Mic Smith", position: 17, of: 75, points: 405 },
      { driver: "Joel Farley", position: 30, of: 75, points: 220 },
    ],
  },
  {
    name: "GSRC Mazda MX-5 Challenge",
    season: GSRC_SEASON_4,
    description: "Spec MX-5 club racing.",
    finishes: [{ driver: "Eli Donaldson", position: 32, of: 89, points: 319 }],
  },
  {
    name: "GSRC GIMSA Open Championship",
    season: GSRC_SEASON_4,
    description: "Multiclass prototype and GT championship.",
    finishes: [
      { driver: "BF Young", position: 38, of: 117, points: 101 },
      { driver: "Mic Smith", position: 64, of: 117, points: 70 },
      { driver: "Joel Farley", position: 77, of: 117, points: 52 },
    ],
  },
];
