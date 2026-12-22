import "./AboutPage.css";
import Arc from "../Components/Arc";
import CursorRing from "../Components/CursorRing";
import ScrollUp from "../Components/ScrollUp";
import { useTranslation } from "react-i18next";
import diploma from "../assets/diploma.webp";
import developer from "../assets/developer.webp";
import present from "../assets/present.webp";
import webdev from "../assets/webdev.webp";
import pietHein from "../assets/Piet-Hein-about.jpg";

const cvUrl =
  "https://drive.google.com/file/d/1_g-SszAD23KJtgUVucaUa7-W6dWuMlhG/view?usp=sharing";

// title, year, text and alt hold translation keys; plain years fall through as-is
const experience = [
  { title: "hboict", year: "hboictYear", text: "hboictDescription", images: [] },
  { title: "create", year: "2025", text: "creativeTech", images: [] },
  {
    title: "bootcamp",
    year: "2024",
    text: "ironhack",
    images: [
      { src: webdev, width: 3000, height: 2250, alt: "ironhackGroupAlt" },
      { src: present, width: 1092, height: 1141, alt: "ironhackPresentationAlt" },
    ],
  },
  {
    title: "wordpress",
    year: "2023-2024",
    text: "solvware",
    images: [{ src: developer, width: 2602, height: 2342, alt: "solvwareAlt" }],
  },
  {
    title: "entrepeneurship",
    year: "2021-2023",
    text: "propaedeuticDiploma",
    images: [{ src: diploma, width: 3024, height: 4032, alt: "diplomaAlt" }],
  },
];

function AboutPage() {
  const { t } = useTranslation();

  return (
    <>
      <CursorRing />
      <ScrollUp />
      <section className="arc-stage">
        <div className="section about-intro">
          <div>
            <h1>{t("aboutTitle")}</h1>
            <p className="about-lead">{t("aboutIntro")}</p>
            <p>{t("aboutBackground")}</p>
            <p>{t("aboutWork")}</p>
            <a className="secondary-button" href={cvUrl}>
              {t("downloadCv")}
            </a>
          </div>
          <img
            src={pietHein}
            alt={t("portraitAlt")}
            width={900}
            height={1200}
            fetchPriority="high"
          />
        </div>
        <div className="about-horizon">
          <Arc />
        </div>
      </section>

      <section className="section">
        <h2>{t("experience")}</h2>
        <ol className="timeline">
          {experience.map(({ title, year, text, images }) => (
            <li key={title}>
              <p className="timeline-year">{t(year)}</p>
              <div>
                <h3>{t(title)}</h3>
                <p>{t(text)}</p>
                {images.length > 0 && (
                  <div className="timeline-images">
                    {images.map(({ alt, ...size }) => (
                      <img key={alt} {...size} alt={t(alt)} loading="lazy" />
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

export default AboutPage;
