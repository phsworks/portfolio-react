import "./ProjectCard.css";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import arrowRight from "../assets/ArrowRight.svg";
import quotely from "../assets/Quotely.webp";
import concepts from "../assets/concepts.webp";
import ironhub from "../assets/ironhub.webp";
import stairway from "../assets/stairwaytoheavenback.webp";
import legacy from "../assets/legacy.webp";
import solvware from "../assets/Solvware.webp";
import tuscany from "../assets/houseintuscany.webp";
import bookhub from "../assets/bookhub-mock.webp";
import readify from "../assets/readifyt-mock.webp";

const images = {
  1: quotely,
  2: concepts,
  3: ironhub,
  4: stairway,
  5: legacy,
  10: solvware,
  12: tuscany,
  14: bookhub,
  16: readify,
};

function ProjectCard({ project }) {
  const { id, title, technologies, translations } = project;
  const { t, i18n } = useTranslation();
  const tr = translations[i18n.resolvedLanguage] || translations.nl;

  return (
    <NavLink to={`/projectdetails/${id}`} className="project-card">
      <div className="project-image">
        <img
          loading="lazy"
          src={images[id] || project.image}
          alt={t("projectImageAlt", { title })}
        />
      </div>
      <div className="project-text">
        <h3>
          {title}
          <img src={arrowRight} alt="" width={24} height={24} />
        </h3>
        <p>{tr.shortDescription}</p>
        <ul className="tags">
          {technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </div>
    </NavLink>
  );
}

export default ProjectCard;
