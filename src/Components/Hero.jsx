import "./Hero.css";
import { HashLink as Link } from "react-router-hash-link";
import Arc from "./Arc";
import { useTranslation } from "react-i18next";

const technologies = ["React", "Next.js", "Node.js", "Python", "PostgreSQL", "MongoDB", "Docker"];

function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero arc-stage">
      <div className="hero-text">
        <p className="hero-label">{t("heroLabel")}</p>
        <h1>{t("heroTitle")}</h1>
        <p className="hero-sub">{t("heroText")}</p>
        <div className="hero-buttons">
          <Link className="primary-button" to="/#contact-section">
            {t("startProject")}
          </Link>
          <Link className="secondary-button" to="/#projects-section">
            {t("viewProjects")}
          </Link>
        </div>
      </div>
      <div className="hero-base">
        <Arc />
        <ul className="hero-tech" aria-label={t("technologies")}>
          {technologies.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Hero;
