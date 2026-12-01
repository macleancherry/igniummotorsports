-- Season 4 (2026) wrap-up news post.
-- Paste into Cloudflare dashboard > D1 > igniummotorsports > Console, then Execute.
-- Safe to run twice: INSERT OR IGNORE skips it if the slug already exists.
-- All figures from Gridrep (GSRC league data). GT3 Platinum, GT3 Gold, GT4 and
-- NASCAR positions are GSRC's official SeriesChief standings.

INSERT OR IGNORE INTO news_posts (title, slug, excerpt, body_markdown, cover_image_url, author, published_at, updated_at, cached_at)
VALUES (
  'Season 4 Wrap: Top-Ten Finishes in Five GSRC Championships',
  'season-4-2026-wrap',
  'Five Ignium drivers raced across eight GSRC championships in Season 4, with top-ten finishes in five of them, led by Mic Smith''s P5 in Super Formula and BF Young''s P6 in GT3 Platinum.',
  'Season 4 of The Gentlemen''s Sim Racing Club is done. Five Ignium drivers raced across eight GSRC championships, and we finished inside the top ten in five of them.

**Mic Smith** was our best championship finisher, **5th of 53 in Super Formula SF23**. He closed the season with a clean P5 at Phillip Island: 50 laps, just 2 incidents.

In **GT3 Platinum**, GSRC''s top GT3 split, **BF Young finished 6th of 58**, with **Eli Donaldson 13th**. At the Sebring finale Eli came home **P5** with the 5th-best average race pace in the field, and BF Young took P8.

**Joel Farley** ran the busiest programme on the team and scored top-ten championship finishes in three series:

- **NASCAR Cup Series:** 7th of 65, and 3rd-cleanest of the 18 drivers who raced enough laps to qualify (over 1,100 laps)
- **GT3 Gold Series:** 9th of 47
- **GT4 Challenge:** 10th of 65

In **GT3 Gold**, **Mic Smith and Mac Cherry finished 11th and 12th, just one point apart**. At the Sebring finale Mac set the 5th-best average race pace of the field.

Elsewhere, Mic finished 17th of 75 in Formula 4, Eli 32nd of 89 in the Mazda MX-5 Challenge, and BF Young 38th of 117 in the GIMSA Open Championship.

GT3 Platinum, GT3 Gold, GT4 and NASCAR positions are GSRC''s official standings, with drop rounds and stewards'' penalties applied. Full standings are on our Results page.

Thank you to GSRC for another season of close, clean racing, and to our partners Delta Racewear and Pimax for their support.',
  '/assets/ignium-hero-car.png',
  'Ignium Motorsport',
  '2026-12-01T12:00:00Z',
  CURRENT_TIMESTAMP,
  CURRENT_TIMESTAMP
);
