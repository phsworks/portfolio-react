import { useEffect, useLayoutEffect, useRef } from "react";
import { Routes, Route, matchPath, useLocation, useNavigationType } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import AboutPage from "./pages/AboutPage";
import ErrorPage from "./pages/ErrorPage";
import { I18nextProvider, useTranslation } from "react-i18next";
import i18n from "./i18n";
import PrivacyPage from "./pages/PrivacyPage";
import projects from "./Data/projects.json";

function App() {
  const location = useLocation();
  const navigationType = useNavigationType();
  const scrollPositions = useRef({});
  const language = useTranslation(undefined, { i18n }).i18n.resolvedLanguage;

  useEffect(() => {
    const id = matchPath("/projectdetails/:id", location.pathname)?.params.id;
    const project = projects.find((p) => p.id === Number(id));
    window.updateMeta(language, location.pathname, project?.title);
  }, [language, location.pathname]);

  // On back/forward (POP) the browser restores the scroll position while the previous,
  // often shorter, page is still rendered, so remember it per history entry instead.
  useLayoutEffect(() => {
    const positions = scrollPositions.current;
    const { key, hash } = location;
    if (navigationType === "POP") {
      if (key in positions) window.scrollTo({ top: positions[key], behavior: "instant" });
    } else if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    const save = () => {
      positions[key] = window.scrollY;
    };
    window.addEventListener("scroll", save);
    return () => window.removeEventListener("scroll", save);
  }, [location, navigationType]);

  return (
    <I18nextProvider i18n={i18n}>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projectdetails/:id" element={<ProjectDetailsPage />} />
          <Route path="/aboutme" element={<AboutPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </main>
      <Footer />
    </I18nextProvider>
  );
}

export default App;
