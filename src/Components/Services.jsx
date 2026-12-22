import "./Services.css";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

const services = ["ai", "websites", "webApps", "mobileApps"];

function Services() {
  const { t } = useTranslation();
  const listRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // the line draws itself each time the section scrolls into view
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "0px 0px -20% 0px",
    });
    observer.observe(listRef.current);
    return () => observer.disconnect();
  }, []);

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
