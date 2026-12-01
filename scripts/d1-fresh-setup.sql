-- One-shot setup for a brand-new, empty D1 database.
-- Equivalent to running migrations/0001..0014 in order.
-- Paste into Cloudflare dashboard > D1 > ignium_motorsport > Console, then Execute.

CREATE TABLE instagram_posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ig_post_id TEXT UNIQUE NOT NULL,
  image_url TEXT NOT NULL,
  caption TEXT,
  permalink TEXT,
  posted_at TEXT,
  synced_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE news_posts (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  body_markdown TEXT,
  cover_image_url TEXT,
  author TEXT,
  published_at TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT
, cached_at TEXT);
INSERT INTO "news_posts" VALUES(2,'Team Claims P2 at Petit Le Mans 2025','instagram-p2-petit-lemans-2025','Ignium Motorsport secured P2 at Petit Le Mans 2025 after a clean and consistent 10-hour run.','The team managed **P2 at Petit Le Mans 2025** on iRacing this weekend.\n\nIgnium kept it clean and moving forward over the full 10-hour race distance and now turns attention to the next event target.\n\nSource: https://www.instagram.com/p/DPeLiy5CEw-/','/news-covers/instagram-p2-petit-lemans-2025.jpg','Ignium Motorsport','2025-10-06T14:43:42Z','2026-12-01 07:15:50','2026-12-01 07:15:50','2026-12-01 07:15:50');
INSERT INTO "news_posts" VALUES(3,'Are You Ready? Team Rally Call','instagram-are-you-ready-team-rally-call','A short team rally post to kick off the next phase of racing and momentum.','A short but direct rally call from Ignium Motorsport: **Are you ready?**\n\nThe team continues building momentum into the next set of races.\n\nSource: https://www.instagram.com/p/DPeLipuiLYW/',NULL,'Ignium Motorsport','2025-03-13T16:32:55Z','2026-12-01 07:15:50','2026-12-01 07:15:50','2026-12-01 07:15:50');
INSERT INTO "news_posts" VALUES(4,'Virtual Daytona 24h: Learn and Improve','instagram-virtual-daytona-24h-learn-and-improve','A reflection post from the virtual Daytona 24h, focused on learning from every race.','After the virtual Daytona 24h weekend, the team shared a familiar message: every race is a chance to reflect and improve.\n\nGood races and hard races both move the team forward.\n\nSource: https://www.instagram.com/p/DFVGkGsoI4N/',NULL,'Ignium Motorsport','2025-01-27T12:53:04Z','2026-12-01 07:15:50','2026-12-01 07:15:50','2026-12-01 07:15:50');
INSERT INTO "news_posts" VALUES(5,'Roar Before 24: Ignium Driver Lineup','instagram-roar-before-24-driver-lineup','Ignium Motorsport announced its Roar Before 24 lineup across TCR, GT4, and LMP3.','Ignium Motorsport drivers hit the track at the **Roar Before 24** event on iRacing across multiple classes.\n\nLineup highlights:\n- **TCR:** Sergio Ferreira, Joel Farley\n- **GT4:** Edward Knight, Adam Atherton\n- **LMP3:** Michael Poole, Dave Van Dam, David Smith\n\nSource: https://www.instagram.com/p/DEpVBN4oNtB/','/news-covers/instagram-roar-before-24-driver-lineup.jpg','Ignium Motorsport','2025-01-10T12:52:48Z','2026-12-01 07:15:50','2026-12-01 07:15:50','2026-12-01 07:15:50');
INSERT INTO "news_posts" VALUES(6,'Sergio Takes Daytona TCR Victory','instagram-sergio-daytona-tcr-victory','Sergio opened the season with a hard-fought Hyundai Veloster TCR victory at Daytona.','What a night for Ignium Motorsport.\n\nSergio delivered a standout drive in the Hyundai Veloster TCR at Daytona, taking a major win and setting the tone for the season ahead.\n\nSource: https://www.instagram.com/p/DEhYFtMOIJ3/','/news-covers/instagram-sergio-daytona-tcr-victory.jpg','Ignium Motorsport','2025-01-07T00:00:00Z','2026-12-01 07:15:50','2026-12-01 07:15:50','2026-12-01 07:15:50');
INSERT INTO "news_posts" VALUES(7,'Bart Marotel Reaches 4K iRating','instagram-bart-marotel-4k-irating','Bart Marotel hit the 4K iRating milestone with a standout Acura GTP win at Sebring.','Ignium Motorsport congratulates **Bart Marotel** on reaching **4K iRating**.\n\nThe milestone came with a victory in the Acura GTP at Sebring, reflecting consistency and racecraft built over the season.\n\nSource: https://www.instagram.com/p/DEYLKdBuVFP/','/news-covers/instagram-bart-marotel-4k-irating.jpg','Ignium Motorsport','2025-01-04T00:00:00Z','2026-12-01 07:15:50','2026-12-01 07:15:50','2026-12-01 07:15:50');
INSERT INTO "news_posts" VALUES(8,'Are You Ready? March Team Rally Call','instagram-are-you-ready-march-2025','A concise team rally call ahead of the next block of races: Are you ready?','A short rally message from Ignium Motorsport ahead of upcoming competition.\n\n**Are you ready?**\n\nSource: https://www.instagram.com/p/DHJXfn3oifD/','/news-covers/instagram-are-you-ready-march-2025.jpg','Ignium Motorsport','2025-03-14T00:00:00Z','2026-12-01 07:15:50','2026-12-01 07:15:50','2026-12-01 07:15:50');
INSERT INTO "news_posts" VALUES(9,'P3 at Motegi in GET Series','instagram-motegi-get-series-p3','Ignium Motorsport secured P3 at Motegi in top split with a three-driver lineup.','Ignium Motorsport finished **P3 at Motegi** in the GET series top split on iRacing.\n\nDriver lineup: Michael Poole, Dave Van Dam, and Martin Greir.\n\nSource: https://www.instagram.com/p/DEKTE2Qt_-F/','/news-covers/instagram-motegi-get-series-p3.webp','Ignium Motorsport','2024-12-29T00:00:00Z','2026-12-01 07:15:50','2026-12-01 07:15:50','2026-12-01 07:15:50');
INSERT INTO "news_posts" VALUES(10,'Luke Jones Takes P2 at Spa in TCR','instagram-luke-jones-p2-spa','Luke Jones delivered a podium performance with P2 at Spa in the Hyundai Veloster TCR.','What a drive from **Luke Jones** with a **P2 finish at Spa** in the Hyundai Veloster TCR.\n\nA strong result that highlighted pace, consistency, and racecraft through the full run.\n\nSource: https://www.instagram.com/p/DD6uNTjugni/','/news-covers/instagram-luke-jones-p2-spa.jpg','Ignium Motorsport','2024-12-23T00:00:00Z','2026-12-01 07:15:50','2026-12-01 07:15:50','2026-12-01 07:15:50');
INSERT INTO "news_posts" VALUES(11,'Sergio Ferreira Season 4 Recognition','instagram-sergio-ferreira-season-4-recognition','Sergio S. Ferreira was recognized after a standout Season 4 and 800+ iRating gain in TCR.','Huge congratulations to **Sergio S. Ferreira** for an outstanding Season 4 with Ignium Motorsport.\n\nThe team highlighted 800+ iRating gained in TCR and praised his progression, dedication, and consistency.\n\nSource: https://www.instagram.com/p/DDuSMA4obkJ/','/news-covers/instagram-sergio-ferreira-season-4-recognition.jpg','Ignium Motorsport','2024-12-18T00:00:00Z','2026-12-01 07:15:50','2026-12-01 07:15:50','2026-12-01 07:15:50');
CREATE INDEX idx_news_slug ON news_posts(slug);
CREATE INDEX idx_news_published ON news_posts(published_at);
CREATE INDEX idx_instagram_posts_posted_at ON instagram_posts (posted_at DESC);
