import "./Footer.css";
import { NavLink } from "react-router-dom";
import { HashLink as Link } from "react-router-hash-link";
import logo from "../assets/PHS-desktop.svg";
import github from "../assets/GithubLogo.webp";
import linkedin from "../assets/linkedin.webp";
import instagram from "../assets/instagram.webp";
import youtube from "../assets/youtube.webp";
import { useTranslation } from "react-i18next";

const socials = [
  { name: "GitHub", icon: github, url: "https://github.com/phsworks?tab=repositories" },
  { name: "LinkedIn", icon: linkedin, url: "https://www.linkedin.com/in/piethein-schouten/" },
  { name: "YouTube", icon: youtube, url: "https://www.youtube.com/channel/UCEIjn71x-ahkmjvUxYURz-w" },
  { name: "Instagram", icon: instagram, url: "https://www.instagram.com/phsdevelopment/" },
];

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <NavLink to="/">
          <img src={logo} alt={t("logoAlt")} width={124} height={74} loading="lazy" />
        </NavLink>
        <ul className="footer-links">
          <li>
            <Link to="/#services-section">{t("services")}</Link>
          </li>
          <li>
            <Link to="/#projects-section">{t("projects")}</Link>
          </li>
          <li>
            <Link to="/#skills-section">Tools</Link>
          </li>
          <li>
            <NavLink to="/aboutme">{t("About")}</NavLink>
          </li>
          <li>
            <Link to="/#contact-section">Contact</Link>
          </li>
        </ul>
        <ul className="footer-socials">
          {socials.map(({ name, icon, url }) => (
            <li key={name}>
              <a href={url}>
                <img src={icon} alt={name} width={22} height={22} loading="lazy" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <small>PHS Development © {new Date().getFullYear()} - KVK: 96450827</small>
    </footer>
  );
}

export default Footer;
