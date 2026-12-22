import "./ErrorPage.css";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import error from "../assets/404.webp";

function ErrorPage() {
  const { t } = useTranslation();

  return (
    <div className="error">
      <img src={error} alt="404" />
      <h1>{t("notFoundTitle")}</h1>
      <p>{t("notFoundText")}</p>
      <NavLink className="secondary-button" to="/">
        {t("backToHome")}
      </NavLink>
    </div>
  );
}

export default ErrorPage;
