import ProjectCard from "../Components/ProjectCard";
import projects from "../Data/projects.json";
import Hero from "../Components/Hero";
import Services from "../Components/Services";
import Skills from "../Components/Skills";
import Contact from "../Components/Contact";
import CursorRing from "../Components/CursorRing";
import ScrollUp from "../Components/ScrollUp";
import "./HomePage.css";
import { useTranslation } from "react-i18next";

const featuredTitles = ["BookHub", "Readify", "Quotely"];
const featured = projects.filter((project) => featuredTitles.includes(project.title));
const others = projects.filter((project) => !featuredTitles.includes(project.title));

function HomePage() {
  const { t } = useTranslation();

  return (
    <>
      <Hero />
      <CursorRing />
      <ScrollUp />
      <Services />
      <section id="projects-section" className="section">
        <h2>{t("projects")}</h2>
        <div className="projects projects-featured">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <h2 className="more-projects">{t("moreProjects")}</h2>
        <div className="projects projects-other">
          {others.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
      <Skills />
      <Contact />
    </>
  );
}

export default HomePage;
