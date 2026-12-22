import { NavLink, useParams } from "react-router-dom";
import projects from "../Data/projects.json";
import ErrorPage from "./ErrorPage";
import "./ProjectDetailsPage.css";
import { useTranslation } from "react-i18next";

function ProjectsDetailsPage() {
  const { id } = useParams();
  const project = projects.find((project) => project.id === Number(id));
  const { t, i18n } = useTranslation();

  if (!project) {
    return <ErrorPage />;
  }

  const { title } = project;
  const tr = project.translations[i18n.resolvedLanguage] || project.translations.nl;

  return (
    <article className="section project-page">
      <h1>{title}</h1>
      <ul className="tags">
        {project.technologies.map((technology) => (
          <li key={technology}>{technology}</li>
        ))}
      </ul>
      <img
        className="project-hero"
        src={project.image}
        alt={t("projectImageAlt", { title })}
        fetchPriority="high"
      />
      <h2>{t("description")}</h2>
      <p>{tr.longDescription}</p>
      <div className="project-buttons">
        {project.liveDemo && (
          <a className="primary-button" href={project.liveDemo}>
            {t("livePreview")}
          </a>
        )}
        {project.githubLink && (
          <a className="secondary-button" href={project.githubLink}>
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.99992 1.33331C7.12444 1.33331 6.25753 1.50575 5.4487 1.84078C4.63986 2.17581 3.90493 2.66688 3.28587 3.28593C2.03563 4.53618 1.33325 6.23187 1.33325 7.99998C1.33325 10.9466 3.24659 13.4466 5.89325 14.3333C6.22659 14.3866 6.33325 14.18 6.33325 14C6.33325 13.8466 6.33325 13.4266 6.33325 12.8733C4.48659 13.2733 4.09325 11.98 4.09325 11.98C3.78659 11.2066 3.35325 11 3.35325 11C2.74659 10.5866 3.39992 10.6 3.39992 10.6C4.06659 10.6466 4.41992 11.2866 4.41992 11.2866C4.99992 12.3 5.97992 12 6.35992 11.84C6.41992 11.4066 6.59325 11.1133 6.77992 10.9466C5.29992 10.78 3.74659 10.2066 3.74659 7.66665C3.74659 6.92665 3.99992 6.33331 4.43325 5.85998C4.36659 5.69331 4.13325 4.99998 4.49992 4.09998C4.49992 4.09998 5.05992 3.91998 6.33325 4.77998C6.85992 4.63331 7.43325 4.55998 7.99992 4.55998C8.56659 4.55998 9.13992 4.63331 9.66659 4.77998C10.9399 3.91998 11.4999 4.09998 11.4999 4.09998C11.8666 4.99998 11.6333 5.69331 11.5666 5.85998C11.9999 6.33331 12.2533 6.92665 12.2533 7.66665C12.2533 10.2133 10.6933 10.7733 9.20659 10.94C9.44659 11.1466 9.66659 11.5533 9.66659 12.1733C9.66659 13.0666 9.66659 13.7866 9.66659 14C9.66659 14.18 9.77325 14.3933 10.1133 14.3333C12.7599 13.44 14.6666 10.9466 14.6666 7.99998C14.6666 7.1245 14.4941 6.25759 14.1591 5.44876C13.8241 4.63992 13.333 3.90499 12.714 3.28593C12.0949 2.66688 11.36 2.17581 10.5511 1.84078C9.7423 1.50575 8.8754 1.33331 7.99992 1.33331V1.33331Z"
                fill="currentcolor"
              />
            </svg>
            GitHub
          </a>
        )}
        <NavLink className="secondary-button" to="/">
          {t("backToHome")}
        </NavLink>
      </div>
      {project.video && (
        <iframe
          src={`https://www.youtube.com/embed/${project.video}`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          title={t("projectVideo", { title })}
          loading="lazy"
        />
      )}
    </article>
  );
}

export default ProjectsDetailsPage;
