/**
 * Championships Ignium Motorsport drivers compete in, with each team
 * driver's championship finish.
 *
 * Plain hand-edited list — no database, no build step. Add a new block at
 * the top each season; the first entry is shown on the homepage.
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

export const championships: Championship[] = [
  {
    name: "GSRC GT3 Gold Series",
    season: GSRC_SEASON_4,
    description: "The Gentlemen's Sim Racing Club's headline GT3 championship — 10 rounds from Road Atlanta to Sebring.",
    finishes: [
      { driver: "Joel Farley", position: 3, of: 88, points: 958 },
      { driver: "Mac Cherry", position: 11, of: 88, points: 718 },
      { driver: "Mic Smith", position: 14, of: 88, points: 703 },
    ],
  },
  {
    name: "GSRC GT4 Challenge",
    season: GSRC_SEASON_4,
    description: "GSRC's GT4 championship, run on the same 10-round calendar as GT3 Gold.",
    finishes: [
      { driver: "Joel Farley", position: 6, of: 71, points: 925 },
      { driver: "Eli Donaldson", position: 56, of: 71, points: 89 },
    ],
  },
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
