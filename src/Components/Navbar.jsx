import "./Navbar.css";
import { NavLink } from "react-router-dom";
import { HashLink as Link } from "react-router-hash-link";
import logo from "../assets/PHS-desktop.svg";
import menu from "../assets/menu-icon.webp";
import X from "../assets/X-mark.webp";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const onKeyDown = (event) => event.key === "Escape" && setIsOpen(false);

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="navbar">
      <NavLink className="navbar-logo" to="/" onClick={closeMenu}>
        <img src={logo} alt={t("logoAlt")} width={80} height={48} />
      </NavLink>
      <nav id="main-nav" className={isOpen ? "is-open" : ""} aria-label={t("mainNav")}>
        <ul>
          <li>
            <Link onClick={closeMenu} to="/#services-section">{t("services")}</Link>
          </li>
          <li>
            <Link onClick={closeMenu} to="/#projects-section">{t("projects")}</Link>
          </li>
          <li>
            <Link onClick={closeMenu} to="/#skills-section">Tools</Link>
          </li>
          <li>
            <NavLink onClick={closeMenu} to="/aboutme">{t("About")}</NavLink>
          </li>
        </ul>
      </nav>
      <LanguageSwitcher />
      <Link className="primary-button" onClick={closeMenu} to="/#contact-section">
        Contact
      </Link>
      <button
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="main-nav"
        aria-label={t(isOpen ? "closeMenu" : "openMenu")}
      >
        <img src={isOpen ? X : menu} alt="" width={32} height={32} />
      </button>
    </header>
  );
}

export default Navbar;
