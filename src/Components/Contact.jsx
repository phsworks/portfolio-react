import "./Contact.css";
import { useState } from "react";
import mail from "../assets/mail.svg";
import map from "../assets/map.svg";
import { useTranslation } from "react-i18next";

function Contact() {
  const { t, i18n } = useTranslation();
  // translation key, or the error text the form service returned
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    setResult("formSending");
    const formData = new FormData(form);

    formData.append("access_key", "3528c7e8-626a-4414-8c64-28210efa7ae3");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setResult("formSuccess");
        form.reset();
      } else {
        console.log("Error", data);
        setResult(data.message || "formError");
      }
    } catch (error) {
      console.log("Error", error);
      setResult("formError");
    }
  };

  return (
    <section id="contact-section" className="section contact">
      <div>
        <h2>{t("startProject")}</h2>
        <p className="contact-text">{t("contactText")}</p>
        <dl className="contact-info">
          <div>
            <dt>
              <img src={mail} alt="" width={24} height={24} />
              {t("email")}
            </dt>
            <dd>
              <a href="mailto:piethein@phsdevelopment.nl">piethein@phsdevelopment.nl</a>
            </dd>
          </div>
          <div>
            <dt>
              <img src={map} alt="" width={24} height={24} />
              {t("address")}
            </dt>
            <dd>{t("countryCity")}</dd>
          </div>
        </dl>
      </div>
      <form onSubmit={onSubmit} className="contact-form">
        <input type="hidden" name="access_key" value="3528c7e8-626a-4414-8c64-28210efa7ae3" />
        <label>
          {t("fullName")}
          <input type="text" name="First name" autoComplete="name" required />
        </label>
        <label>
          {t("email")}
          <input type="email" name="Email" autoComplete="email" required />
        </label>
        <label>
          {t("companyOptional")}
          <input type="text" name="Company" autoComplete="organization" />
        </label>
        <label>
          {t("phoneOptional")}
          <input type="tel" name="Phone number" autoComplete="tel" />
        </label>
        <label className="contact-message">
          {t("message")}
          <textarea name="Message" rows={5} required></textarea>
        </label>
        <button className="primary-button" type="submit" disabled={result === "formSending"}>
          {t("sendMessage")}
        </button>
        <p className="contact-result" role="status">{i18n.exists(result) ? t(result) : result}</p>
      </form>
    </section>
  );
}

export default Contact;
