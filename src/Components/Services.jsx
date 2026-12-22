import "./Services.css";
import { useTranslation } from "react-i18next";
import { useInView } from "../useInView";

const services = ["ai", "websites", "webApps", "mobileApps"];

function Services() {
  const { t } = useTranslation();
  // the line draws itself each time the section scrolls into view
  const [listRef, visible] = useInView();

  return (
    <section id="services-section" className="section">
      <h2>{t("services")}</h2>
      <div ref={listRef} className={visible ? "services is-visible" : "services"}>
        <span className="services-line" aria-hidden="true" />
        {services.map((key, index) => (
          <div key={key} className="service" style={{ "--step": index / services.length }}>
            <h3>{t(key)}</h3>
            <p>{t(`${key}Text`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
