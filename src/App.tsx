import { useEffect } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Garage61Badge } from "./components/Garage61Badge";
import { SeasonStrip } from "./components/SeasonStrip";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { NewsArticlePage } from "./pages/NewsArticlePage";
import { NewsPage } from "./pages/NewsPage";
import { ResultsPage } from "./pages/ResultsPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { SponsorsPage } from "./pages/SponsorsPage";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/news", label: "News" },
  { to: "/results", label: "Results" },
  { to: "/sponsors", label: "Sponsors" },
  { to: "/contact", label: "Contact" },
];

const SITE_NAME = "Ignium Motorsport";
const pageTitles: Record<string, string> = {
  "/about": "About",
  "/news": "News",
  "/results": "Results",
  "/sponsors": "Sponsors & Partners",
  "/contact": "Contact",
};

function usePageTitle() {
  const { pathname } = useLocation();
  useEffect(() => {
    // News articles set their own title from the post.
    if (pathname.startsWith("/news/")) return;
    const page = pageTitles[pathname];
    document.title = pathname === "/" ? `${SITE_NAME} | Ignite Your Passion` : `${page ?? "Page Not Found"} | ${SITE_NAME}`;
  }, [pathname]);
}

export default function App() {
  usePageTitle();

  return (
    <div className="app-root">
      <header className="site-header">
        <div className="site-header-inner">
          <Link className="logo-lockup" to="/">
            <img src="/ignium-wordmark.svg" alt="Ignium Motorsport" />
          </Link>

          <nav className="site-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? "active" : "")}
                end={item.to === "/"}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Garage61Badge />
          <Link className="header-cta" to="/sponsors">
            Partner with us
          </Link>
        </div>
      </header>
      <SeasonStrip />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:slug" element={<NewsArticlePage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/sponsors" element={<SponsorsPage />} />
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
